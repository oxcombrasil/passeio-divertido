// Lê conteudo/ (editado no painel em /admin/) e escreve passeios.js, fotos.js e a página de cada passeio em passeios/<slug>/.
// Roda sozinho no GitHub a cada mudança em conteudo/. Para rodar à mão: node scripts/gerar.mjs
import {readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {deflateSync, crc32} from 'node:zlib';
import {topo} from './topo.mjs';
import {pagina} from './pagina.mjs';
import {paginaLugar, LISTAS, CORES, DESENHOS, desenho} from './lugar.mjs';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const ler = c => JSON.parse(readFileSync(RAIZ + c, 'utf8'));
const DIAS = {dom: 0, seg: 1, ter: 2, qua: 3, qui: 4, sex: 5, sab: 6};
const ZONAS = ['norte', 'sul', 'leste', 'oeste', 'centro', 'arredores', 'todas'];
const TEMAS = ['ar', 'bicho', 'diversao', 'ciencia', 'museu', 'show', 'cidade', 'bate', 'musica', 'oficina', 'ferias'];
const erros = [];

const vazio = v => v == null || v === '' || (Array.isArray(v) && !v.length);
const dias = l => vazio(l) ? undefined : l.map(d => DIAS[d]).sort((a, b) => a - b);
const faixas = l => vazio(l) ? undefined : [...l].sort((a, b) => a.ate - b.ate).map(f => [f.ate, f.preco]);
const site = v => vazio(v) ? undefined : v.trim().replace(/^https?:\/\//i, '');
const perfil = v => vazio(v) ? undefined : v.trim().replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, '').replace(/^@/, '').replace(/[/?].*$/, '');
const texto = v => vazio(v) ? undefined : String(v).trim();
const arquivo = v => String(v).replace(/^\/?img\//, '');
const diaMes = d => d.split('/').reverse().join('-');

function foto(f, padrao, onde) {
  const nome = arquivo(f.arquivo);
  if (!existsSync(RAIZ + 'img/' + nome)) erros.push(`${onde}: a foto img/${nome} não existe`);
  if (nome.startsWith('capa-')) return {arq: nome, titulo: 'Ilustração', autor: 'Passeio Divertido', url: '', lic: ''};
  return {arq: nome === padrao ? undefined : nome, titulo: f.titulo || f.legenda || 'Foto', autor: f.autor || 'autor não informado', url: f.link || '', lic: f.licenca || '', real: f.do_lugar ? 1 : undefined};
}

const NOMES = 'conteudo/avaliacoes-nomes.json';
const nomes = existsSync(RAIZ + NOMES) ? ler(NOMES) : {};
const pasta = n => existsSync(RAIZ + n) ? readdirSync(RAIZ + n).filter(a => a.endsWith('.json')).map(a => ({slug: a.slice(0, -5), ...ler(n + '/' + a)})) : [];
// Evento sem foto ganha uma capa desenhada (img/capa-...). Evento vira um passeio com data: um dia só não precisa de último dia, e datas soltas valem no lugar do período
const CAPAS = {musica: 4, oficina: 5};
const capaPronta = p => `capa-${CAPAS[p.tema] ? `${p.tema}-${[...p.slug].reduce((t, x) => t + x.charCodeAt(0), 0) % CAPAS[p.tema] + 1}` : 'evento'}.jpg`;
const evento = p => {
  const datas = vazio(p.datas) ? undefined : [...new Set(p.datas)].sort();
  const semana = datas && Object.keys(DIAS).filter(k => datas.some(q => new Date(q + 'T12:00Z').getUTCDay() === DIAS[k]));
  return {...p, evento: true, fotos: vazio(p.fotos) ? [{arquivo: capaPronta(p)}] : p.fotos, datas, dias: semana || p.dias, comeca_em: datas?.[0] ?? p.comeca_em, termina_em: datas?.at(-1) ?? (vazio(p.termina_em) ? p.comeca_em : p.termina_em)};
};
const lista = [...pasta('conteudo/passeios').sort((a, b) => (a.ordem ?? 1e9) - (b.ordem ?? 1e9) || a.slug.localeCompare(b.slug)),
  ...pasta('conteudo/eventos').map(evento).sort((a, b) => String(a.comeca_em).localeCompare(String(b.comeca_em)) || a.slug.localeCompare(b.slug))];
const iguais = lista.map(p => p.slug).filter((s, i, l) => l.indexOf(s) !== i);
if (iguais.length) erros.push(`evento e passeio com o mesmo endereço de página: ${iguais.join(', ')}. Mude o nome do evento`);
const visiveis = lista.filter(p => !p.oculto);
const fotos = {};

const passeios = visiveis.map(p => {
  const falta = ['nome', 'tema', 'zona', 'bairro', 'endereco', 'idade_min', 'preco_adulto', 'lugar', 'horario', 'frase', 'fonte_nome', 'fonte_link', 'fotos', ...(p.evento ? ['local', 'comeca_em'] : [])].filter(k => vazio(p[k]));
  if (falta.length) { erros.push(`${p.slug}: falta preencher ${falta.join(', ')}`); return null; }
  if (!ZONAS.includes(p.zona) || !TEMAS.includes(p.tema) || (p.tambem || []).some(t => !TEMAS.includes(t))) erros.push(`${p.slug}: zona ou tema desconhecido`);
  if (p.evento && p.termina_em < p.comeca_em) erros.push(`${p.slug}: o último dia vem antes do primeiro`);
  p.fotos.forEach((f, i) => { fotos[p.slug + (i ? '#' + (i + 1) : '')] = foto(f, i ? '' : p.slug + '.jpg', p.slug); });
  // As avaliações no banco ficam ligadas ao primeiro nome publicado, mesmo que o passeio mude de nome.
  nomes[p.slug] ??= p.nome.trim();
  return {
    n: p.nome.trim(), av: nomes[p.slug] === p.nome.trim() ? undefined : nomes[p.slug],
    ev: p.evento ? 1 : undefined, lo: p.evento ? texto(p.local) : undefined, dl: p.datas,
    tm: p.tema, tx: vazio(p.tambem) ? undefined : p.tambem, im: p.slug, z: p.zona, b: p.bairro, e: p.endereco, id: vazio(p.idade_max) ? [p.idade_min] : [p.idade_min, p.idade_max],
    a: p.preco_adulto, ap: p.preco_a_partir ? 1 : undefined, c: faixas(p.precos_crianca), gp: p.preco_grupo || undefined,
    pf: vazio(p.precos_futuros) ? undefined : [...p.precos_futuros].sort((a, b) => a.a_partir.localeCompare(b.a_partir))
      .map(f => ({de: f.a_partir, a: f.preco_adulto, c: faixas(f.precos_crianca), gp: f.preco_grupo || undefined})),
    extra: p.extras_pagos ? 1 : undefined,
    d: dias(p.dias) ?? null, g: dias(p.dias_gratis), g1: p.primeiro_domingo_gratis ? 1 : undefined,
    de: texto(p.comeca_em), ate: texto(p.termina_em), fecha: vazio(p.datas_fechado) ? undefined : p.datas_fechado.map(diaMes),
    t: p.lugar, h: p.horario, conf: p.confirmar_horario ? 1 : undefined,
    nt: p.noite === 'dia_e_noite' ? dias(p.noite_dias) ?? 1 : undefined, sn: p.noite === 'so_noite' ? 1 : undefined,
    x: p.frase, k: texto(p.observacao), f: p.fonte_nome, l: p.fonte_link, u: texto(p.fonte_data) ?? (vazio(p.fonte_consultada) ? 'sem data' : undefined),
    v: texto(p.fonte_consultada), nc: p.fonte_incompleta ? 1 : undefined,
    s: site(p.site), tel: texto(p.telefone), wa: texto(p.whatsapp), ig: perfil(p.instagram), em: texto(p.email),
  };
}).filter(Boolean);

const repetidos = passeios.map(p => p.n).filter((n, i, l) => l.indexOf(n) !== i);
if (repetidos.length) erros.push(`nome repetido: ${repetidos.join(', ')}`);

const destaques = ler('conteudo/destaques.json').destaques.flatMap(d => {
  const p = passeios.find(x => x.im === d.passeio);
  if (!p) { console.warn(`Destaque sem passeio publicado, ficou de fora: ${d.passeio}`); return []; }
  fotos['hero-' + p.im] = foto(d.foto, `hero-${p.im}.jpg`, 'destaques');
  return [[p.n, d.titulo]];
});
if (!destaques.length) erros.push('destaques: precisa de pelo menos um passeio publicado');

// Boas ideias da home: a ordem é a do painel. Quem não estiver aberto no dia dá a vez ao próximo da lista.
const ideias = ler('conteudo/ideias.json').ideias.filter(s => passeios.some(p => p.im === s) || console.warn(`Ideia sem passeio publicado, ficou de fora: ${s}`));

// Livrarias, restaurantes e lojas de brinquedos: lugares para emendar no passeio. Não têm preço nem página própria, e a foto é opcional
const TIPOS = {livraria: 'LIVRARIAS', restaurante: 'RESTAURANTES', brinquedo: 'BRINQUEDOS'};
// Letra branca ou escura, a que tiver mais contraste com a cor da capa
const letra = cor => { const [r, g, b] = [1, 3, 5].map(i => parseInt(cor.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4), l = .2126 * r + .7152 * g + .0722 * b; return 1.05 / (l + .05) >= (l + .05) / .062 ? '#fff' : '#141d2e'; };
// Cor da capa como imagem PNG: o navegador de alguns celulares escurece cor de fundo, mas não imagem
const pedaco = (t, d) => { const c = Buffer.concat([Buffer.from(t), d]), n = Buffer.alloc(4), s = Buffer.alloc(4); n.writeUInt32BE(d.length); s.writeUInt32BE(crc32(c)); return Buffer.concat([n, c, s]); };
const fundo = cor => { const L = 64, px = [1, 3, 5].map(i => parseInt(cor.slice(i, i + 2), 16) || 0), ih = Buffer.from([0, 0, 0, L, 0, 0, 0, L, 8, 2, 0, 0, 0]);
  return 'data:image/png;base64,' + Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), pedaco('IHDR', ih), pedaco('IDAT', deflateSync(Buffer.from(Array(L).fill([0, ...Array(L).fill(px).flat()]).flat()), {level: 9})), pedaco('IEND', Buffer.alloc(0))]).toString('base64'); };
// Logo bem comprido (4 vezes mais largo que alto) ocupa mais da capa. A medida vem do cabeçalho do PNG
const comprido = nome => { const b = existsSync(RAIZ + 'img/' + nome) && /\.png$/i.test(nome) && readFileSync(RAIZ + 'img/' + nome); return b && b.readUInt32BE(16) >= 4 * b.readUInt32BE(20); };
const esperando = [];
const lugares = Object.fromEntries(Object.values(TIPOS).map(t => [t, []])), paginasLugar = [];
for (const p of pasta('conteudo/lugares').filter(p => !p.oculto).sort((a, b) => (a.ordem ?? 1e9) - (b.ordem ?? 1e9) || a.slug.localeCompare(b.slug))) {
  const falta = ['nome', 'tipo', 'frase', 'zona', 'bairro', 'endereco', ...(vazio(p.horario) ? [] : ['dias'])].filter(k => vazio(p[k]));
  if (falta.length) { erros.push(`${p.slug}: falta preencher ${falta.join(', ')}`); continue; }
  if (!ZONAS.includes(p.zona) || !TIPOS[p.tipo]) { erros.push(`${p.slug}: zona ou tipo desconhecido`); continue; }
  const f = vazio(p.fotos) ? undefined : p.fotos.map(f => foto(f, '', p.slug));
  const tg = p['filtros_' + p.tipo] ?? [];
  // Capa com a marca, para livrarias e restaurantes: vale com logo e cor, e a fachada pode entrar depois. Sem logo ou sem cor, fica o desenho
  const m = ['livraria', 'restaurante'].includes(p.tipo) && p.capa_marca || {}, marca = ['logo', 'cor'].filter(k => vazio(m[k]));
  if (!marca.length && vazio(m.fachada)) esperando.push(p.nome);
  if (!marca.length) {
    if (!/^#[0-9a-f]{6}$/i.test(m.cor)) erros.push(`${p.slug}: a cor da capa precisa ser como #522c85`);
    for (const k of ['fachada', 'logo']) if (!vazio(m[k]) && !existsSync(RAIZ + 'img/' + arquivo(m[k]))) erros.push(`${p.slug}: a imagem img/${arquivo(m[k])} não existe`);
  }
  const v = {
    sl: p.slug, n: p.nome.trim(), z: p.zona, b: p.bairro, e: p.endereco, x: p.frase, tg, m: desenho(p.tipo, tg, p.desenho), co: paginasLugar.length % CORES.length,
    s: site(p.site), tel: texto(p.telefone), wa: texto(p.whatsapp), ig: perfil(p.instagram), em: texto(p.email),
    d: dias(p.dias), h: texto(p.horario), conf: p.horario && p.confirmar_horario ? 1 : undefined,
    nt: p.noite === 'dia_e_noite' ? dias(p.noite_dias) ?? 1 : undefined, sn: p.noite === 'so_noite' ? 1 : undefined,
    fecha: vazio(p.datas_fechado) ? undefined : p.datas_fechado.map(diaMes), k: texto(p.observacao),
    im: f?.[0].arq, mc: marca.length ? undefined : [vazio(m.fachada) ? '' : arquivo(m.fachada), arquivo(m.logo), m.cor, letra(m.cor), `${comprido(arquivo(m.logo)) ? ' lc' : ''}${m.mostrar_nome ? ' nm' : ''}`, fundo(m.cor)], jaNoSite: passeios.some(q => q.im === p.ja_no_site) ? p.ja_no_site : undefined,
  };
  lugares[TIPOS[p.tipo]].push(v);
  paginasLugar.push({v, p});
}

if (esperando.length) console.log(`Capas ainda sem a foto da fachada: ${esperando.join('; ')}`);
if (erros.length) {
  for (const e of erros) console.error(`${process.env.GITHUB_ACTIONS ? '::error::' : 'Erro: '}${e}`);
  process.exit(1);
}

const linhas = l => l.map(x => JSON.stringify(x)).join(',\n');
writeFileSync(RAIZ + 'passeios.js', `/* Arquivo gerado por scripts/gerar.mjs. Não edite aqui: mude em conteudo/passeios/, conteudo/eventos/ ou no painel em /admin/.
   z: zona | id: [idade mín, máx] sugerida, sem máx quando não há limite | a: preço adulto | c: faixas da criança [idade até, preço] | pf: preços que mudam em uma data
   d: dias que abre (0=dom) | g: dias grátis | g1: grátis no 1º domingo do mês | de/ate: período | t: ar, coberto ou misto
   u: mês em que a fonte foi atualizada | tm: divisão da página | nt: aberto depois das 19h (ou os dias em que fica), vale para dia e noite | sn: só à noite | im: foto em img/
   v: mês em que consultamos o site oficial | nc: o site oficial não publica todos os dados
   conf: horário precisa ser confirmado | gp: preço fechado do grupo | av: nome usado nas avaliações, quando o passeio mudou de nome
   ev: evento, com data para acabar | lo: nome do local do evento | dl: datas soltas do evento | ap: preço "a partir de" | tx: outros tipos em que o lugar também aparece
   s: site | tel: telefone | wa: WhatsApp | ig: Instagram, sem @ | em: e-mail */
const PASSEIOS=[
${linhas(passeios)}
];
const DESTAQUES=${JSON.stringify(destaques)};
const IDEIAS=${JSON.stringify(ideias)};
// Troca o preço sozinho quando chega a data marcada no painel
{const h=new Date(),hoje=[h.getFullYear(),h.getMonth()+1,h.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
for(const p of PASSEIOS)for(const f of p.pf||[])if(f.de<=hoje){p.a=f.a;if(f.c)p.c=f.c;if(f.gp)p.gp=f.gp}}
`);
writeFileSync(RAIZ + 'lugares.js', `/* Arquivo gerado por scripts/gerar.mjs. Não edite aqui: mude em conteudo/lugares/ ou no painel em /admin/.
   Mesmos campos de passeios.js, mais sl: página em lugares/ | tg: filtros | m e co: desenho e cor da capa quando não há foto | im: primeira foto | mc: capa com a marca [fachada ou vazio, logo, cor, cor da letra, ajustes, cor em imagem] | jaNoSite: endereço do passeio que já fala deste lugar */
${Object.entries(lugares).map(([k, l]) => `const ${k}=[\n${linhas(l)}\n];`).join('\n')}
const FILTROS=${JSON.stringify(Object.fromEntries(Object.values(LISTAS).map(t => [t.chave, t.tg])))};
const CORES=${JSON.stringify(CORES)};
const DESENHOS=${JSON.stringify(DESENHOS)};
`);
writeFileSync(RAIZ + 'fotos.js', `/* Arquivo gerado por scripts/gerar.mjs. Não edite aqui: mude em conteudo/ ou no painel em /admin/. */
const NOTA_FOTOS="Quase todas as fotos são ilustrativas e não mostram os lugares citados.";
const FOTOS={
${Object.entries(fotos).map(([k, f]) => `${JSON.stringify(k)}:${JSON.stringify(f)}`).join(',\n')}
};
`);
writeFileSync(RAIZ + NOMES, JSON.stringify(Object.fromEntries(Object.entries(nomes).sort(([a], [b]) => a < b ? -1 : 1)), null, 2) + '\n');

// Uma página por passeio. A pasta passeios/ é refeita inteira, então quem foi escondido ou apagado some do site.
const SITE = 'https://' + readFileSync(RAIZ + 'CNAME', 'utf8').trim();
const HOJE = new Date().toLocaleDateString('en-CA', {timeZone: 'America/Sao_Paulo'});
const capa = slug => fotos[slug].arq || slug + '.jpg';
rmSync(RAIZ + 'passeios', {recursive: true, force: true});
for (const p of passeios) {
  const c = visiveis.find(x => x.slug === p.im);
  const album = c.fotos.map(f => ({src: arquivo(f.arquivo), legenda: texto(f.legenda), titulo: texto(f.titulo), autor: f.autor || (arquivo(f.arquivo).startsWith('capa-') ? 'Ilustração do Passeio Divertido' : 'autor não informado'), lic: f.licenca || '', url: f.link || '', real: !!f.do_lugar, topo: !!f.mostrar_topo, capa: arquivo(f.arquivo).startsWith('capa-')}));
  mkdirSync(`${RAIZ}passeios/${p.im}`, {recursive: true});
  writeFileSync(`${RAIZ}passeios/${p.im}/index.html`, pagina(p, c, album, passeios, capa, SITE, HOJE));
}
// Uma página por livraria, restaurante e loja, menos para quem já tem página de passeio
rmSync(RAIZ + 'lugares', {recursive: true, force: true});
for (const {v, p} of paginasLugar) if (!v.jaNoSite) {
  const album = (vazio(p.fotos) ? [] : p.fotos).map(f => ({src: arquivo(f.arquivo), legenda: texto(f.legenda), titulo: texto(f.titulo), autor: texto(f.autor), lic: texto(f.licenca)}));
  mkdirSync(`${RAIZ}lugares/${v.sl}`, {recursive: true});
  writeFileSync(`${RAIZ}lugares/${v.sl}/index.html`, paginaLugar(v, p, p.tipo, album, passeios, capa, SITE, HOJE));
}
console.log(`${passeios.filter(p => !p.ev).length} passeios e ${passeios.filter(p => p.ev).length} eventos publicados, ${lista.length - visiveis.length} escondidos, ${destaques.length} destaques, ${Object.values(lugares).flat().length} livrarias, restaurantes e lojas.`);

// Sobre nós é feita à mão; só o topo, igual ao das outras páginas internas, entra aqui
const SOBRE = RAIZ + 'sobre/index.html';
writeFileSync(SOBRE, readFileSync(SOBRE, 'utf8').replace(/<!-- topo -->[\s\S]*<!-- \/topo -->/, () => `<!-- topo -->${topo('../')}<!-- /topo -->`));
