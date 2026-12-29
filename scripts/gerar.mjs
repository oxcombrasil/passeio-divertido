// Lê conteudo/ (editado no painel em /admin/) e escreve passeios.js, fotos.js e a página de cada passeio em passeios/<slug>/.
// Roda sozinho no GitHub a cada mudança em conteudo/. Para rodar à mão: node scripts/gerar.mjs
import {readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {pagina} from './pagina.mjs';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const ler = c => JSON.parse(readFileSync(RAIZ + c, 'utf8'));
const DIAS = {dom: 0, seg: 1, ter: 2, qua: 3, qui: 4, sex: 5, sab: 6};
const ZONAS = ['norte', 'sul', 'leste', 'oeste', 'centro', 'arredores', 'todas'];
const TEMAS = ['ar', 'museu', 'bicho', 'show', 'ferias'];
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
  return {arq: nome === padrao ? undefined : nome, titulo: f.titulo || f.legenda || 'Foto', autor: f.autor || 'autor não informado', url: f.link || '', lic: f.licenca || ''};
}

const NOMES = 'conteudo/avaliacoes-nomes.json';
const nomes = existsSync(RAIZ + NOMES) ? ler(NOMES) : {};
const lista = readdirSync(RAIZ + 'conteudo/passeios').filter(a => a.endsWith('.json')).map(a => ({slug: a.slice(0, -5), ...ler('conteudo/passeios/' + a)}))
  .sort((a, b) => (a.ordem ?? 1e9) - (b.ordem ?? 1e9) || a.slug.localeCompare(b.slug));
const visiveis = lista.filter(p => !p.oculto);
const fotos = {};

const passeios = visiveis.map(p => {
  const falta = ['nome', 'tema', 'zona', 'bairro', 'endereco', 'idade_min', 'idade_max', 'preco_adulto', 'lugar', 'horario', 'frase', 'fonte_nome', 'fonte_link', 'fotos'].filter(k => vazio(p[k]));
  if (falta.length) { erros.push(`${p.slug}: falta preencher ${falta.join(', ')}`); return null; }
  if (!ZONAS.includes(p.zona) || !TEMAS.includes(p.tema)) erros.push(`${p.slug}: zona ou tema desconhecido`);
  p.fotos.forEach((f, i) => { fotos[p.slug + (i ? '#' + (i + 1) : '')] = foto(f, i ? '' : p.slug + '.jpg', p.slug); });
  // As avaliações no banco ficam ligadas ao primeiro nome publicado, mesmo que o passeio mude de nome.
  nomes[p.slug] ??= p.nome.trim();
  return {
    n: p.nome.trim(), av: nomes[p.slug] === p.nome.trim() ? undefined : nomes[p.slug],
    tm: p.tema, im: p.slug, z: p.zona, b: p.bairro, e: p.endereco, id: [p.idade_min, p.idade_max],
    a: p.preco_adulto, c: faixas(p.precos_crianca), gp: p.preco_grupo || undefined,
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

if (erros.length) {
  for (const e of erros) console.error(`${process.env.GITHUB_ACTIONS ? '::error::' : 'Erro: '}${e}`);
  process.exit(1);
}

const linhas = l => l.map(x => JSON.stringify(x)).join(',\n');
writeFileSync(RAIZ + 'passeios.js', `/* Arquivo gerado por scripts/gerar.mjs. Não edite aqui: mude em conteudo/passeios/ ou no painel em /admin/.
   z: zona | id: [idade mín, máx] sugerida | a: preço adulto | c: faixas da criança [idade até, preço] | pf: preços que mudam em uma data
   d: dias que abre (0=dom) | g: dias grátis | g1: grátis no 1º domingo do mês | de/ate: período | t: ar, coberto ou misto
   u: mês em que a fonte foi atualizada | tm: divisão da página | nt: aberto depois das 19h (ou os dias em que fica), vale para dia e noite | sn: só à noite | im: foto em img/
   v: mês em que consultamos o site oficial | nc: o site oficial não publica todos os dados
   conf: horário precisa ser confirmado | gp: preço fechado do grupo | av: nome usado nas avaliações, quando o passeio mudou de nome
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
  const album = c.fotos.map(f => ({src: arquivo(f.arquivo), legenda: texto(f.legenda), titulo: texto(f.titulo), autor: f.autor || 'autor não informado', lic: f.licenca || '', url: f.link || '', real: !!f.do_lugar}));
  mkdirSync(`${RAIZ}passeios/${p.im}`, {recursive: true});
  writeFileSync(`${RAIZ}passeios/${p.im}/index.html`, pagina(p, c, album, passeios, capa, SITE, HOJE));
}
console.log(`${passeios.length} passeios publicados, ${lista.length - visiveis.length} escondidos, ${destaques.length} destaques.`);
