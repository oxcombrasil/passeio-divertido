import {topo} from './topo.mjs';
// Monta o HTML da página de um passeio. Quem chama é scripts/gerar.mjs, que grava em passeios/<slug>/index.html.
const D = {
  pin: '<path d="M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>',
  rota: '<path d="M12 2.800 21.200 12 12 21.200 2.800 12z"/><path d="M9 15v-2.500a1.500 1.500 0 0 1 1.500-1.500H15M13 8.800l2.200 2.200-2.200 2.200"/>',
  insta: '<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M16.800 7.200v.01"/>',
  zap: '<path d="M3.500 20.500l1.300-4.300a8.500 8.500 0 1 1 3.200 3.100z"/><path d="M9 8.300c-.6 3.400 3 7 6.600 6.700l.6-1.800-2-1-1 .9c-1.100-.5-1.900-1.300-2.400-2.400l.9-1-.9-2z"/>',
  fone: '<path d="M6 3.500h3l1.500 4.300-2 1.500a12 12 0 0 0 6.200 6.200l1.500-2 4.300 1.500v3a2 2 0 0 1-2.200 2A16.500 16.500 0 0 1 4 5.700a2 2 0 0 1 2-2.200z"/>',
  site: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3.500 6 3.500 9s-.5 6-3.500 9c-3-3-3.500-6-3.500-9S9 6 12 3z"/>',
  email: '<path d="M3.500 5.500h17v13h-17zM4 6l8 7 8-7"/>',
  ingresso: '<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v10"/>',
  crianca: '<circle cx="12" cy="12" r="9"/><path d="M8 14c2 3 6 3 8 0M9 9v.5M15 9v.5"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
  casa: '<path d="M3 11l9-7 9 7M5.500 9.500V20h13V9.500M10 20v-5.500h4V20"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  lua: '<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z"/>',
  envia: '<path d="M12 15V3.500M7.500 7.500 12 3l4.500 4.500M5 12v8h14v-8"/>',
  coracao: '<path d="M12 20.500 4 12.600A5 5 0 0 1 12 6.600a5 5 0 0 1 8 6z"/>',
  metro: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8.500 14v.01M15.500 14v.01M8 17l-2 4M16 17l2 4"/>',
  carro: '<path d="M4 16v-4l2-5.500h12L20 12v4zM4 12h16M5.500 16v2.500M18.500 16v2.500M7.500 14v.01M16.500 14v.01"/>',
  comida: '<path d="M7 3v7M4.500 3v4.500a2.500 2.500 0 0 0 5 0V3M7 10v11M17 21v-7h-2.500V7c0-2.500 1.500-4 2.500-4z"/>',
  calendario: '<path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/>',
  foto: '<path d="M4 7h4l1.500-2.500h5L16 7h4v12H4z"/><circle cx="12" cy="13" r="3.500"/>',
  esq: '<path d="M15 5l-7 7 7 7"/>', dir: '<path d="M9 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
  planeta: '<circle cx="12" cy="12" r="5"/><path d="M7.500 14.500C4 17 2 18.700 2.700 19.700c1 1.500 6.300-1 11.500-4.700s8-7.500 7.100-9c-.7-1-3.400-.1-6.800 1.500"/>',
  bicho: '<path d="M12 7v12M12 9C10 4 4 3.500 3.500 6.500S7 13 12 12M12 12c-4 0-6.500 2-5.500 4.500S11 17 12 14M12 9c2-5 8-5.500 8.500-2.500S17 13 12 12M12 12c4 0 6.500 2 5.500 4.500S13 17 12 14"/>',
  raio: '<path d="M13 2.500 5 13.500h6L10 21.500l9-12h-6.500z"/>',
  ciencia: '<path d="M9.500 3h5M10.500 3v6L5 18.500A1.700 1.700 0 0 0 6.500 21h11a1.700 1.700 0 0 0 1.500-2.500L13.500 9V3M7.800 14.500h8.400"/>',
  dna: '<path d="M7 2.500c0 7 10 5.500 10 12 0 3-1.500 5-1.500 7M17 2.500c0 7-10 5.500-10 12 0 3 1.500 5 1.500 7M8 5.500h8M8 18.500h8M9.500 15h5"/>',
  estrela: '<path d="M12 2.800l2.800 5.900 6.400.8-4.700 4.500 1.200 6.400L12 17.300l-5.700 3.100 1.200-6.400L2.800 9.500l6.400-.8z"/>',
};
export const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${D[n] || D.estrela}</svg>`;
export const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
// Texto de apresentação: cada linha escrita no painel vira um parágrafo
export const sobre = (t, titulo) => t && t.trim() ? `<section class="sob"><h2>${titulo}</h2>${t.trim().split(/\n+/).map(x => `<p>${esc(x)}</p>`).join('')}</section>\n` : '';
// Nome do ícone de contato: inteiro em tela larga, curto no celular, para todos caberem em uma linha
const CURTO = {pin: 'Maps', fone: 'Ligar', site: 'Site'};
export const rotulo = (i, t) => CURTO[i] ? `<b class="lgo">${esc(t)}</b><b class="cur">${CURTO[i]}</b>` : `<b>${esc(t)}</b>`;
// Barra fixa do celular: Google Maps e Waze ao lado de "Como chegar". Com ingresso ou reserva, os dois viram só ícones e o botão principal ganha o espaço
// As cores da marca entram como imagem, para não mudarem no celular que escurece o site sozinho (o mesmo cuidado das capas em home.css)
const MARCA = {pin: ['maps', '34a853'], rota: ['waze', '33ccff']};
export const marca = (R, i) => MARCA[i] ? `<img class="fd" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 9' preserveAspectRatio='none'%3E%3Cpath fill='%23${MARCA[i][1]}' d='M0 0h9v9H0z'/%3E%3C/svg%3E" alt=""><img class="lm" src="${R}img/${MARCA[i][0]}.svg" alt="">` : ic(i);
export const caminho = (R, rota, waze, so) => `${so ? '' : '<b>Como chegar</b>'}<a class="bt gm${so ? ' so' : ''}" href="${rota}" ${fora} aria-label="Como chegar pelo Google Maps">${marca(R, 'pin')}${so ? '' : '<span>Google Maps</span>'}</a><a class="bt wz${so ? ' so' : ''}" href="${waze}" ${fora} aria-label="Como chegar pelo Waze">${marca(R, 'rota')}${so ? '' : '<span>Waze</span>'}</a>`;
export const linhas = s => esc(s).replace(/\n+/g, '<br>');
export const fora = 'target="_blank" rel="noopener"';
export const num = t => t.replace(/\D/g, '');
const rs = v => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2});
export const ponto = s => /[.!?]$/.test(s.trim()) ? s.trim() : s.trim() + '.';
export const e = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l.at(-1);
const NOS = ['aos domingos', 'às segundas', 'às terças', 'às quartas', 'às quintas', 'às sextas', 'aos sábados'];
export const ZONA = {norte: 'Zona Norte', sul: 'Zona Sul', leste: 'Zona Leste', oeste: 'Zona Oeste', centro: 'Centro', arredores: 'Arredores', todas: 'Várias zonas'};
const LUGAR = {coberto: ['casa', 'Lugar coberto'], ar: ['sol', 'Ao ar livre'], misto: ['sol', 'Parte coberta, parte ao ar livre']};
export const SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
// Sem idade_max o passeio não tem limite: "Livre" ou "A partir de X anos".
export const idade = p => p.id[1] === undefined ? (p.id[0] ? `A partir de ${p.id[0]} ${p.id[0] === 1 ? 'ano' : 'anos'}` : 'Livre') : (p.id[0] === 0 ? 'Até ' + p.id[1] : p.id[0] + ' a ' + p.id[1]) + ' anos';
export const curta = (s, n) => s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';

// Preço que vale em uma data (AAAA-MM-DD), com as mudanças marcadas no painel
export function precoEm(p, hoje) {
  let r = {a: p.a, c: p.c, gp: p.gp};
  for (const f of p.pf || []) if (f.de <= hoje) r = {a: f.a, c: f.c || r.c, gp: f.gp || r.gp};
  return r;
}

function respostaPreco(p, v) {
  if (p.ap) return `Ingressos a partir de ${rs(v.a)}. O valor muda conforme o setor e o lote.${v.c && !v.c[0][1] ? ` Até ${v.c[0][0] === 1 ? '1 ano' : v.c[0][0] + ' anos'}, no colo, não paga.` : ''}`;
  if (v.gp) return `${rs(v.gp)} no total, para o grupo.`;
  if (v.a === 0 && !v.c) return p.extra ? 'A entrada é grátis. Algumas atrações são pagas à parte.' : 'A entrada é grátis.';
  let ini = 0;
  const f = (v.c || []).map(([ate, preco]) => { const t = `${ini === 0 ? 'até ' + ate : ini === ate ? ate : ini + ' a ' + ate} anos: ${preco ? rs(preco) : 'grátis'}`; ini = ate + 1; return t; });
  return `Adulto: ${v.a ? rs(v.a) : 'grátis'}. ${f.length ? 'Crianças, ' + f.join('; ') + '.' : 'Criança paga o mesmo valor.'}`;
}

function perguntasPadrao(p, v) {
  const l = [['Quanto custa a entrada?', [respostaPreco(p, v), p.k].filter(Boolean).map(ponto).join(' ')]];
  if (v.a > 0 && (p.g || p.g1)) l.push(['Tem dia grátis?', `Sim, ${e([...(p.g || []).map(d => NOS[d]), ...(p.g1 ? ['no primeiro domingo do mês'] : [])])}.`]);
  l.push(['Qual é o horário?', ponto(p.h) + (p.conf ? ' Confirme com o lugar antes de ir.' : '')]);
  l.push(['Para que idade é indicado?', `${idade(p) === 'Livre' ? 'É livre para todas as idades, de bebês a adultos. O lugar pode ter regras próprias.' : `${idade(p)}. É uma sugestão para escolher o passeio, e o lugar pode ter regras próprias.`}`]);
  l.push(['Dá para ir em dia de chuva?', p.t === 'coberto' ? 'Sim, o lugar é coberto.' : p.t === 'ar' ? 'O passeio é ao ar livre, então prefira um dia sem chuva.' : 'Uma parte é coberta e outra fica ao ar livre. Com chuva, o passeio pode ficar mais curto.']);
  return l.map(([pergunta, resposta]) => ({pergunta, resposta}));
}

// Vizinhos quando o painel não escolheu: mesmo bairro primeiro, depois a mesma zona
const semAcento = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
export function vizinhos(p, todos, hoje) {
  const nota = q => (semAcento(q.b) === semAcento(p.b) ? 4 : 0) + (q.z === p.z ? 2 : 0) + (q.tm !== p.tm ? .5 : 0) - (q.ate ? 1.5 : 0);
  return todos.filter(q => !(q.ate < hoje) && q.im !== p.im && q.z === p.z && p.z !== 'todas').sort((a, b) => nota(b) - nota(a)).slice(0, 3);
}

// p: passeio já convertido para o site | c: o que veio do painel | fotos: [{src, legenda, autor, lic, url, real}] | todos: passeios publicados
const dia = s => new Date(s + 'T12:00Z');
const extenso = s => dia(s).toLocaleDateString('pt-BR', {day: 'numeric', month: 'long', timeZone: 'UTC'});
const numeros = l => e(l.map(s => String(dia(s).getUTCDate())));
// "Sábado, 9 de janeiro", "9, 16 e 23 de janeiro" ou "9 a 24 de janeiro"
export function periodo(p) {
  if (p.de === p.ate) return dia(p.de).toLocaleDateString('pt-BR', {weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC'}).replace(/^./, x => x.toUpperCase());
  const mesmo = p.de.slice(0, 7) === p.ate.slice(0, 7);
  if (p.dl && p.dl.length < 7) return mesmo ? `${numeros(p.dl)} de ${extenso(p.ate).split(' de ')[1]}` : e(p.dl.map(extenso));
  return `${mesmo ? dia(p.de).getUTCDate() : extenso(p.de)} a ${extenso(p.ate)}`;
}

// Aviso embaixo do botão de compra: quem vende e responde pelo ingresso é o lugar, ou a bilheteria que ele indica
const BILHETERIAS = {'sympla.com.br': 'Sympla', 'megapass.com.br': 'Megapass', 'feverup.com': 'Fever', 'ticketmaster.com.br': 'Ticketmaster', 'uhuu.com': 'Uhuu', 'byinti.com': 'INTI', 'ingresse.com': 'Ingresse'};
function avisoVenda(link) {
  const host = new URL(link).hostname, b = Object.keys(BILHETERIAS).find(d => host === d || host.endsWith('.' + d)), nome = BILHETERIAS[b];
  const quem = nome ? `Compra na ${nome}, bilheteria oficial do lugar. Eles respondem` : 'Compra no site do próprio lugar, que responde';
  return `${quem} por ingresso, pagamento e trocas. <b>O Passeio Divertido não vende ingressos.</b>`;
}

// Crédito das fotos: embaixo da galeria vai só o da foto maior (no celular, o da foto que está na tela), e o completo fica na foto ampliada
const licenca = l => String(l || '').replace(/^CC (BY(?:-SA)?) (\d\.\d)/, (t, k, v) => `<a href="https://creativecommons.org/licenses/${k.toLowerCase()}/${v}/">${t}</a>`);
export const quem = f => !f.autor ? '' : f.capa ? `Ilustração: ${esc(f.autor.replace(/^Ilustração do /, ''))}` : `Foto: ${esc(f.autor)}`;
export const creditoCurto = fotos => fotos.some(f => f.autor) ? `<p class="crd" id="aut">${quem(fotos[0])}</p>` : '';
export const legendaFoto = (f, alt) => `<figcaption><span>${alt}</span>${f.autor ? `<small>${[quem(f), f.url ? `<a href="${esc(f.url)}"${f.titulo ? ` title="${esc(f.titulo)}"` : ''}>origem</a>` : '', licenca(esc(f.lic || ''))].filter(Boolean).join(', ')}</small>` : ''}</figcaption>`;
export function pagina(p, c, fotos, todos, capa, SITE, hoje) {
  const R = '../../', url = `${SITE}/passeios/${p.im}/`, v = precoEm(p, hoje);
  const busca = encodeURIComponent(p.ev ? `${p.lo}, ${p.e}, ${p.z === 'arredores' ? p.b : 'São Paulo'}` : p.n + (p.z === 'arredores' ? ', ' + p.e + ', SP' : ' São Paulo'));
  const mapa = `https://www.google.com/maps/search/?api=1&amp;query=${busca}`, rota = `https://www.google.com/maps/dir/?api=1&amp;destination=${busca}`, waze = `https://waze.com/ul?q=${busca}&amp;navigate=yes`;
  const zap = c.whatsapp_link || (p.wa ? 'https://wa.me/55' + num(p.wa) : '');
  const ingresso = c.ingresso_link || '';
  const cheg = c.como_chegar || {}, atracoes = c.atracoes || [];
  const dicas = [
    ...(c.dicas || []),
    ...(p.conf || p.nc ? [{titulo: 'Confirme antes de sair', texto: p.nc ? 'O site oficial não informa tudo. Confirme o horário e o preço com o lugar.' : 'O horário pode mudar. Confirme com o lugar no dia do passeio.', icone: 'relogio'}] : []),
    ...(p.fecha ? [{titulo: 'Datas em que não abre', texto: `${e(p.fecha.map(d => d.split('-').reverse().join('/')))}.`, icone: 'calendario'}] : []),
  ];
  const perguntas = (c.perguntas || []).length ? c.perguntas : perguntasPadrao(p, v);
  const perto = (c.proximos || []).map(s => todos.find(q => q.im === s)).filter(q => q && q.im !== p.im && !(q.ate < hoje));
  const juntar = perto.length ? perto.slice(0, 3) : vizinhos(p, todos, hoje);
  const desc = c.descricao_google || curta(`${p.n} com crianças: ${ponto(p.x)} Veja preço, horário, idade indicada e como chegar.`, 160);
  const n = fotos.length, ilustra = fotos.every(f => !f.real), alt = f => esc(f.legenda || (f.real ? p.n : 'Foto ilustrativa'));
  const links = [
    [mapa, 'pin', 'Google Maps'], [waze, 'rota', 'Waze'],
    p.ig && [`https://www.instagram.com/${esc(p.ig)}/`, 'insta', 'Instagram'], zap && [esc(zap), 'zap', 'WhatsApp'],
    p.tel && [`tel:${/^0800/.test(p.tel) ? num(p.tel) : '+55' + num(p.tel)}`, 'fone', p.tel], p.s && ['https://' + esc(p.s), 'site', 'Site oficial'], p.em && ['mailto:' + esc(p.em), 'email', 'E-mail'],
  ].filter(Boolean);
  const lista = (l, t) => l.map(d => `<li>${ic(d.icone || t)}<div><b>${esc(d.titulo)}</b><p>${linhas(d.texto)}${d.link ? ` <a href="${esc(d.link)}" ${fora}>Ver mais</a>` : ''}</p></div></li>`).join('\n');
  const trans = [cheg.transporte && {titulo: 'De metrô ou ônibus', texto: cheg.transporte, icone: 'metro'}, (cheg.carro || cheg.estacionamento) && {titulo: 'De carro', texto: [cheg.carro, cheg.estacionamento].filter(Boolean).map(ponto).join(' '), icone: 'carro'}].filter(Boolean);
  const gratisTxt = v.a > 0 && (p.g || p.g1) ? `Grátis ${e([...(p.g || []).map(d => NOS[d]), ...(p.g1 ? ['no primeiro domingo do mês'] : [])])}.` : '';
  const ld = {'@context': 'https://schema.org', '@type': p.tm === 'museu' || p.im.startsWith('museu-') ? 'Museum' : p.tm === 'ar' ? 'Park' : 'TouristAttraction', name: p.n, description: p.x, url, telephone: p.tel, sameAs: [p.s && 'https://' + p.s, p.ig && `https://www.instagram.com/${p.ig}/`].filter(Boolean), isAccessibleForFree: v.a === 0 && !v.gp && !(v.c || []).some(f => f[1]), address: {'@type': 'PostalAddress', streetAddress: p.e, addressLocality: p.z === 'arredores' ? p.b : 'São Paulo', addressRegion: 'SP', addressCountry: 'BR'}, image: ilustra ? undefined : fotos.filter(f => f.real).map(f => `${SITE}/img/${f.src}`)};
  if (p.ev) {
    Object.assign(ld, {'@type': 'Event', startDate: p.de, endDate: p.ate, eventStatus: 'https://schema.org/EventScheduled', location: {'@type': 'Place', name: p.lo, address: ld.address}});
    delete ld.address; delete ld.telephone;
  }
  return `<!DOCTYPE html>
<!-- Gerado por scripts/gerar.mjs a partir de conteudo/${p.ev ? 'eventos' : 'passeios'}/${p.im}.json. Não edite aqui. -->
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.n)}: ${p.ev ? 'data' : 'preço'}, ${p.ev ? 'preço' : 'horário'} e como chegar | Passeio Divertido</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Passeio Divertido"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(p.n)} com crianças"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${SITE}/img/${esc(fotos[0].src)}"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"><link rel="stylesheet" href="${R}pagina.css?v=25">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head><body data-passeio="${esc(p.im)}">
${topo(R)}
<main><div class="w">
<div class="gal"><div id="fotos" class="f${Math.min(n, 5)}">${fotos.map((f, i) => `<button type="button" data-i="${i}" data-autor="${quem(f)}" aria-label="Ampliar foto: ${alt(f)}"><img src="${R}img/${esc(f.src)}" alt="${alt(f)}"${f.topo ? ' style="object-position:50% 0"' : ''}${i > 4 ? ' loading="lazy"' : ''}></button>`).join('')}</div>${ilustra && !fotos.every(f => f.capa) ? '<span class="ilu">Foto ilustrativa</span>' : ''}${n > 1 ? `<button class="bt todas" id="abre" type="button">${ic('foto')}Ver as ${n} fotos</button><div id="cont" aria-hidden="true">1 de ${n}</div>` : ''}</div>${creditoCurto(fotos)}
<p class="fim" id="fim" data-ate="${p.ate || ''}" hidden>Esta programação já terminou. <a href="${R}">Ver outros passeios</a></p>
<div class="mgl m${Math.min(n, 5)}"><p class="mig"><a href="${R}">Passeios</a> / <a href="${R}#${p.z}-${Math.max(p.id[0], Math.min(p.id[1] ?? 7, 7))}-livre">${ZONA[p.z]}</a></p><button class="bt" id="sal" type="button" aria-pressed="false">${ic('coracao')}<span>Salvar neste aparelho</span></button><a class="bt" href="https://wa.me/?text=${encodeURIComponent(`Que tal este passeio? ${p.n} ${url}`)}" ${fora}>${ic('envia')}<span>Mandar no WhatsApp</span></a></div>
<div class="cab"><div class="c1">
<h1>${esc(p.n)}</h1>
<p class="sub">${esc(p.x)}</p>
<ul class="fat">${p.ev ? `<li>${ic('calendario')}${periodo(p)}</li>` : ''}<li>${ic('crianca')}${idade(p) === 'Livre' ? 'Livre para todas as idades' : idade(p)}</li>${c.ultima_entrada ? `<li>${ic('relogio')}${esc(c.ultima_entrada)}</li>` : ''}<li>${ic(LUGAR[p.t][0])}${LUGAR[p.t][1]}</li>${p.sn ? `<li>${ic('lua')}Só à noite</li>` : p.nt ? `<li>${ic('lua')}Abre também à noite</li>` : ''}<li>${ic('pin')}${esc(p.ev ? `${p.lo}, ${p.b}` : p.b)}</li></ul>
<nav class="lks" aria-label="Endereço, redes e contato">${links.map(([h, i, t]) => `<a class="${i}" href="${h}"${/^http/.test(h) ? ' ' + fora : ''}><span>${marca(R, i)}</span>${rotulo(i, t)}</a>`).join('\n')}</nav></div>
<div class="c2">${sobre(c.sobre, p.ev ? 'Sobre o evento' : 'Sobre o passeio')}${atracoes.length ? `<section><h2>O que as crianças vão encontrar</h2><div class="alas">${atracoes.map(a => `<div>${ic(a.icone || 'estrela')}<h3>${esc(a.titulo)}</h3><p>${linhas(a.texto)}</p></div>`).join('')}</div></section>` : ''}
${dicas.length ? `<section><h2>Bom saber antes de ir</h2><ul class="dic">${lista(dicas, 'estrela')}</ul></section>` : ''}
<section id="chegar"><h2>Como chegar</h2><p class="end">${p.ev && !semAcento(p.e).includes(semAcento(p.lo)) ? esc(p.lo) + '<br>' : ''}${esc(p.e)}${semAcento(p.e).includes(semAcento(p.b)) ? '' : '<br>' + esc(p.b)}${p.z === 'arredores' ? '' : ', São Paulo'}</p>${trans.length ? `<ul class="dic">${lista(trans, 'pin')}</ul>` : ''}
${ingresso ? `<div class="bts dsk"><a class="bt" href="${rota}" ${fora}>${ic('pin')}Como chegar</a></div>` : ''}</section>
<section id="avs" hidden></section>
<section><h2>Perguntas frequentes</h2>${perguntas.map((q, i) => `<details${i ? '' : ' open'}><summary>${esc(q.pergunta)}</summary><p>${linhas(q.resposta)}</p></details>`).join('\n')}</section></div>
<aside class="lado"><h2>${p.ev ? 'Quando' : 'Planeje a visita'}</h2>${p.ev ? `<p class="st">${periodo(p)}</p>` : ''}<p class="st">${esc(p.h)}</p>
${p.d && !p.ev ? `<ul class="sem" aria-label="Dias em que abre">${SEMANA.map((d, i) => { const f = !p.d.includes(i), g = v.a > 0 && (p.g || []).includes(i); return `<li data-d="${i}" class="${f ? 'f' : g ? 'g' : ''}"${f ? ' aria-label="' + d + ', fechado"' : g ? ' aria-label="' + d + ', grátis"' : ''}>${d}</li>`; }).join('')}</ul>` : ''}
${gratisTxt ? `<p class="leg">${gratisTxt}</p>` : ''}
<div id="calc">${v.a === 0 && !v.c && !v.gp ? `<p class="gratis">${p.extra ? 'Entrada grátis' : 'Grátis'}</p>` : `<p class="obs">${respostaPreco(p, v)}</p>`}</div>
${p.k ? `<p class="leg obs">${esc(p.k)}</p>` : ''}
${ingresso ? `<a class="bt p" href="${esc(ingresso)}" ${fora}>${ic('ingresso')}Comprar ingresso</a><p class="leg avv">${avisoVenda(ingresso)}</p>` : `<a class="bt p dsk" href="${rota}" ${fora}>${ic('pin')}Como chegar</a>`}</aside>
</div></div>
${juntar.length ? `<div class="pto"><div class="w"><h2>${perto.length ? 'Dá para juntar no mesmo dia' : p.z === 'arredores' ? 'Outros passeios fora da capital' : 'Mais passeios na mesma região'}</h2><div class="gd">${juntar.map(q => `<a class="cd" href="${R}passeios/${q.im}/"><img src="${R}img/${esc(capa(q.im))}" alt="" loading="lazy"><h3>${esc(q.n)}</h3><span>${esc(q.b)}, ${idade(q).replace(/^./, c => c.toLowerCase())}</span></a>`).join('')}</div></div></div>` : ''}</main>
<footer class="w"><p>Informações: <a href="${esc(p.l)}">${esc(p.f)}</a>${p.v ? `, consultado em ${esc(p.v)}` : p.u && p.u !== 'sem data' ? `, atualizado em ${esc(p.u)}` : ''}. Preços e horários podem mudar, então confirme antes de sair.</p></footer>
<div class="fixa">${caminho(R, rota, waze, ingresso)}${ingresso ? `<a class="bt p" href="${esc(ingresso)}" ${fora}>${ic('ingresso')}Ingresso</a>` : ''}</div>
<dialog id="dlg" aria-label="Fotos"><span id="fn"></span><button id="fx" type="button" aria-label="Fechar">${ic('x')}</button><button id="fa" type="button" aria-label="Foto anterior">${ic('esq')}</button><button id="fp" type="button" aria-label="Próxima foto">${ic('dir')}</button><div id="rolo" tabindex="0">${fotos.map(f => `<figure><img src="${R}img/${esc(f.src)}" alt="${alt(f)}" loading="lazy">${legendaFoto(f, alt(f))}</figure>`).join('')}</div></dialog>
<script src="${R}passeios.js"></script><script src="${R}config.js"></script><script src="${R}avaliacoes.js"></script><script src="${R}pagina.js?v=6"></script><script src="${R}barra.js?v=8"></script><script src="${R}menu.js?v=2"></script>
</body></html>
`;
}
export const ICONES = Object.keys(D);
