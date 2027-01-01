// Monta a página de cada livraria, restaurante e loja de brinquedos. Quem chama é scripts/gerar.mjs, que grava em lugares/<slug>/index.html.
import {ic, esc, sobre, linhas, fora, num, ponto, e, ZONA, SEMANA, curta, vizinhos, idade} from './pagina.mjs';

// Um lugar por tipo: nomes, endereço da lista na home, filtros e o desenho da capa quando não há foto
export const LISTAS = {
  livraria: {chave: 'livrarias', nome: 'Livrarias', um: 'Livraria', da: 'da livraria', ld: 'BookStore', pad: 'livro', des: {}, ico: {inf: 'crianca', his: 'estrela', caf: 'comida', can: 'crianca', qui: 'sol', bri: 'estrela'},
    tg: {inf: 'Só infantil', his: 'Histórias e oficinas', caf: 'Café', can: 'Cantinho para crianças', qui: 'Quintal ou jardim', bri: 'Brinquedos e jogos'}},
  restaurante: {chave: 'restaurantes', nome: 'Restaurantes', um: 'Restaurante', da: 'do restaurante', ld: 'Restaurant', pad: 'talher', des: {sho: 'estrela', jog: 'dado', ar: 'arvore', kid: 'bexiga'}, ico: {tem: 'estrela', kid: 'crianca', jog: 'ingresso', ar: 'sol', sho: 'estrela'},
    tg: {tem: 'Temático', kid: 'Espaço para brincar', jog: 'Jogos', ar: 'Área ao ar livre', sho: 'Shows e personagens'}},
  brinquedo: {chave: 'brinquedos', nome: 'Lojas de brinquedos', um: 'Loja de brinquedos', da: 'da loja', ld: 'ToyStore', pad: 'sacola', des: {tab: 'dado', col: 'robo', ofi: 'lapis', edu: 'bloco', bri: 'bexiga'}, ico: {edu: 'ciencia', ofi: 'estrela', bri: 'crianca', col: 'estrela', tab: 'ingresso', shp: 'casa'},
    tg: {edu: 'Educativos', ofi: 'Oficinas', bri: 'Pode brincar na loja', col: 'Colecionáveis', tab: 'Jogos de tabuleiro', shp: 'No shopping'}},
};
export const CORES = [['#003acc','#fff'],['#ffb400','#141d2e'],['#1d2f22','#fff'],['#fa642d','#141d2e'],['#bcd4ff','#141d2e'],['#8f1d3f','#fff'],['#ffd0c2','#141d2e']];
export const DESENHOS = {talher:'<path d="M22 6h6v26h5V6h6v26h5V6h6v32c0 8-5 12-9 13v43H31V51c-4-1-9-5-9-13zM62 6c12 2 18 16 18 32 0 9-3 14-7 16v40H62z"/>',estrela:'<path d="M50 5l13 29 32 4-24 21 7 32-28-16-28 16 7-32L5 38l32-4z"/>',dado:'<path fill-rule="evenodd" d="M20 8h60a12 12 0 0 1 12 12v60a12 12 0 0 1-12 12H20A12 12 0 0 1 8 80V20A12 12 0 0 1 20 8zm9 13a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm42 0a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM50 42a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM29 63a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm42 0a8 8 0 1 0 0 16 8 8 0 0 0 0-16z"/>',bexiga:'<path d="M50 4c18 0 30 14 30 31 0 16-13 31-26 35l5 7h-7c0 8 8 10 2 20l-5-3c4-6-3-9-3-17h-5l5-7C33 66 20 51 20 35 20 18 32 4 50 4z"/>',robo:'<path fill-rule="evenodd" d="M46 4h8v12h20a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8V24a8 8 0 0 1 8-8h20zM36 28a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm28 0a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM28 63h44v31H57V82H43v12H28zM12 64h10v20H12zm66 0h10v20H78z"/>',lapis:'<path d="M68 8l24 24-10 10-24-24zM53 23l24 24-42 42-29 5 5-29z"/>',sacola:'<path fill-rule="evenodd" d="M30 30v-6a20 20 0 0 1 40 0v6h16l6 64H8l6-64zm8 0h24v-6a12 12 0 0 0-24 0z"/>',livro:'<path d="M46 26C36 16 20 14 4 14v58c16 0 32 2 42 12zM54 26c10-10 26-12 42-12v58c-16 0-32 2-42 12z"/>',xicara:'<path d="M12 40h58v6h8a14 14 0 0 1 0 28h-9c-4 10-12 14-20 14H33C20 88 12 78 12 64zm58 14v12h8a6 6 0 0 0 0-12zM28 32c-8-10 6-12 0-24h7c6 12-8 14 0 24zM48 32c-8-10 6-12 0-24h7c6 12-8 14 0 24z"/>',arvore:'<circle cx="50" cy="26" r="20"/><circle cx="28" cy="46" r="20"/><circle cx="72" cy="46" r="20"/><circle cx="50" cy="50" r="20"/><path d="M45 60h10v36H45z"/>',balao:'<path d="M14 10h72a8 8 0 0 1 8 8v44a8 8 0 0 1-8 8H50L28 90V70H14a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8zm12 18v7h48v-7zm0 17v7h32v-7z" fill-rule="evenodd"/>',bloco:'<path d="M28 8h44v38H28zM6 52h42v38H6zM54 52h40v38H54z"/>',bola:'<path fill-rule="evenodd" d="M50 5a45 45 0 1 0 0 90 45 45 0 0 0 0-90zm0 26 19 14-7 22H38l-7-22zM46 13v12L28 38l-13-5a38 38 0 0 1 31-20zm8 0a38 38 0 0 1 31 20l-13 5-18-13zM12 41l12 5 7 22-8 9a38 38 0 0 1-11-36zm76 0a38 38 0 0 1-11 36l-8-9 7-22zM38 75h24l5 9a38 38 0 0 1-34 0z"/>'};
export const desenho = (tipo, tg, escolhido) => { const t = LISTAS[tipo]; return DESENHOS[escolhido] ? escolhido : t.des[Object.keys(t.des).find(k => tg.includes(k))] || t.pad; };

// "Terça a sexta, 10h às 19h. Sábado, 9h às 18h" vira uma linha para cada parte
const horarios = h => h.split(/\. /).map(f => f.replace(/\.$/, '').match(/^(.*?), (\d.*)$/)?.slice(1) || [f, '']);

// v: lugar já convertido para lugares.js | c: o que veio do painel | tipo: chave de LISTAS | fotos | todos: passeios publicados
export function paginaLugar(v, c, tipo, fotos, todos, capa, SITE, hoje) {
  const T = LISTAS[tipo], R = '../../', url = `${SITE}/lugares/${v.sl}/`, longe = v.z === 'arredores';
  const busca = encodeURIComponent(`${v.n}, ${v.e}, ${longe ? v.b : 'São Paulo'}`);
  const mapa = `https://www.google.com/maps/search/?api=1&amp;query=${busca}`, rota = `https://www.google.com/maps/dir/?api=1&amp;destination=${busca}`, waze = `https://waze.com/ul?q=${busca}&amp;navigate=yes`;
  const zap = v.wa && 'https://wa.me/55' + num(v.wa), insta = v.ig && `https://www.instagram.com/${esc(v.ig)}/`, reserva = c.reserva_link;
  const links = [[mapa, 'pin', 'Google Maps'], [waze, 'rota', 'Waze'], insta && [insta, 'insta', 'Instagram'], zap && [zap, 'zap', 'WhatsApp'],
    v.tel && ['tel:+55' + num(v.tel), 'fone', v.tel], v.s && ['https://' + esc(v.s), 'site', 'Site oficial'], v.em && ['mailto:' + esc(v.em), 'email', 'E-mail']].filter(Boolean);
  const desc = curta(`${v.n}, em ${v.b}: ${ponto(v.x)} Veja horário, endereço, contato e como chegar.`, 160);
  const dicas = [...(c.dicas || []).map(d => [d.icone || 'estrela', esc(d.titulo), d.texto]), v.k && ['estrela', 'Bom saber', ponto(v.k)],
    v.fecha && ['calendario', 'Datas em que não abre', `${e(v.fecha.map(d => d.split('-').reverse().join('/')))}.`]].filter(Boolean);
  const perto = vizinhos({...v, im: v.jaNoSite}, todos.filter(q => !q.ev && !q.ate), hoje), atracoes = c.atracoes || [];
  const n = fotos.length, alt = f => esc(f.legenda || v.n), co = CORES[v.co];
  const ld = {'@context': 'https://schema.org', '@type': T.ld, name: v.n, description: v.x, url, telephone: v.tel || v.wa, sameAs: [v.s && 'https://' + v.s, v.ig && `https://www.instagram.com/${v.ig}/`].filter(Boolean), address: {'@type': 'PostalAddress', streetAddress: v.e, addressLocality: longe ? v.b : 'São Paulo', addressRegion: 'SP', addressCountry: 'BR'}, image: n ? fotos.map(f => `${SITE}/img/${f.src}`) : undefined};
  const bt = (h, i, t, p) => `<a class="bt${p ? ' p' : ''}" href="${h}" ${fora}>${ic(i)}${t}</a>`;
  return `<!DOCTYPE html>
<!-- Gerado por scripts/gerar.mjs a partir de conteudo/lugares/${v.sl}.json. Não edite aqui. -->
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(v.n)}: horário, endereço e como chegar | Passeio Divertido</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Passeio Divertido"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(v.n)} com crianças"><meta property="og:description" content="${esc(desc)}">${n ? `<meta property="og:image" content="${SITE}/img/${esc(fotos[0].src)}"><meta name="twitter:card" content="summary_large_image">` : ''}
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"><link rel="stylesheet" href="${R}pagina.css?v=5">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head><body>
<header class="w topo"><a href="${R}"><img src="${R}img/logo.svg" alt="Passeio Divertido, página inicial"></a>
<a class="bt" href="https://wa.me/?text=${encodeURIComponent(`Que tal este lugar? ${v.n} ${url}`)}" ${fora}>${ic('envia')}<span>Mandar no WhatsApp</span></a><button type="button" class="bt" data-menu aria-haspopup="dialog"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>Menu</span></button></header>
<main><div class="w">
${n ? `<div class="gal"><div id="fotos" class="f${Math.min(n, 5)}">${fotos.map((f, i) => `<button type="button" data-i="${i}" aria-label="Ampliar foto: ${alt(f)}"><img src="${R}img/${esc(f.src)}" alt="${alt(f)}"${i > 4 ? ' loading="lazy"' : ''}></button>`).join('')}</div>${n > 1 ? `<button class="bt todas" id="abre" type="button">${ic('foto')}Ver as ${n} fotos</button><div id="cont" aria-hidden="true">1 de ${n}</div>` : ''}</div>`
    : v.mc ? `<div class="dese" style="background:${v.mc[2]}"><img src="${R}img/${esc(v.mc[1])}" alt="" style="max-width:min(62%,360px);max-height:170px"></div>`
    : `<div class="dese" style="background:${co[0]};color:${co[1]}"><svg viewBox="0 0 100 100" aria-hidden="true">${DESENHOS[v.m]}</svg></div>`}
<div class="cab"><div class="c1">
<p class="mig"><a href="${R}">Passeios</a> / <a href="${R}#${T.chave}">${T.nome}</a> / ${ZONA[v.z]}</p>
<h1>${esc(v.n)}</h1>
<p class="sub">${esc(v.x)}</p>
<ul class="fat">${v.tg.map(g => `<li>${ic(T.ico[g])}${T.tg[g]}</li>`).join('')}${v.sn ? `<li>${ic('lua')}Só à noite</li>` : v.nt ? `<li>${ic('lua')}Abre também à noite</li>` : ''}<li>${ic('pin')}${esc(v.b)}</li></ul>
<nav class="lks" aria-label="Endereço, redes e contato">${links.map(([h, i, t]) => `<a class="${i}" href="${h}"${/^http/.test(h) ? ' ' + fora : ''}><span>${ic(i)}</span>${esc(t)}</a>`).join('\n')}</nav></div>
<div class="c2">${sobre(c.sobre, `Sobre ${{livraria: 'a livraria', restaurante: 'o restaurante', brinquedo: 'a loja'}[tipo]}`)}${atracoes.length ? `<section><h2>O que as crianças vão encontrar</h2><div class="alas">${atracoes.map(a => `<div>${ic(a.icone || 'estrela')}<h3>${esc(a.titulo)}</h3><p>${linhas(a.texto)}</p></div>`).join('')}</div></section>` : ''}
${dicas.length ? `<section><h2>Antes de ir</h2><ul class="dic">${dicas.map(([i, t, x]) => `<li>${ic(i)}<div><b>${t}</b><p>${linhas(x)}</p></div></li>`).join('')}</ul></section>` : ''}
${insta ? `<section id="instagram"><h2>Veja no Instagram</h2><div class="ig"><div><p class="conta">@${esc(v.ig)}</p><p>As publicações mais recentes do perfil ${T.da}.</p><div class="bts">${bt(insta, 'insta', 'Abrir no Instagram')}</div></div>
<div><div class="igq" id="igq" data-ig="${esc(v.ig)}"><div class="igc"><span>${ic('insta')}</span>Carregando publicações</div></div><p class="igr">O Instagram pode registrar a sua visita a esta parte da página.</p><p id="igm" role="status"></p></div></div></section>` : ''}
<section id="chegar"><h2>Como chegar</h2><p class="end">${esc(v.e)}<br>${esc(v.b)}${longe ? '' : ', São Paulo'}</p>
<div class="bts">${bt(rota, 'pin', 'Traçar rota no Google Maps', 1)}${bt(waze, 'rota', 'Abrir no Waze')}</div></section></div>
<aside class="lado"><h2>Planeje a visita</h2>${v.d ? `<ul class="sem" aria-label="Dias em que abre">${SEMANA.map((d, i) => `<li data-d="${i}"${v.d.includes(i) ? '' : ` class="f" aria-label="${d}, fechado"`}>${d}</li>`).join('')}</ul>` : ''}
${v.h ? `<ul class="dic hrs">${horarios(v.h).map(([d, h]) => `<li>${ic('relogio')}<div><b>${esc(d)}</b><p>${esc(h)}</p></div></li>`).join('')}</ul>${v.conf ? '<p class="leg">Confirme o horário antes de ir.</p>' : ''}` : `<p class="st">Não encontramos o horário. Confirme com ${tipo === 'restaurante' ? 'o restaurante' : tipo === 'livraria' ? 'a livraria' : 'a loja'} antes de ir.</p>`}
${reserva ? bt(esc(reserva), 'calendario', 'Reservar mesa', 1) : zap ? bt(zap, 'zap', 'Falar no WhatsApp') : ''}${bt(rota, 'pin', 'Como chegar', !reserva)}</aside>
</div></div>
${perto.length ? `<div class="pto"><div class="w"><h2>${longe ? 'Passeios fora da capital' : 'Passeios na mesma região'}</h2><div class="gd">${perto.map(q => `<a class="cd" href="${R}passeios/${q.im}/"><img src="${R}img/${esc(capa(q.im))}" alt="" loading="lazy"><h3>${esc(q.n)}</h3><span>${esc(q.b)}, ${idade(q).replace('Até', 'até')}</span></a>`).join('')}</div></div></div>` : ''}</main>
<footer class="w"><p>Informações consultadas em ${esc(c.fonte_consultada || 'dez/2026')}. Os horários podem mudar, então confirme antes de sair.</p>${n ? `<details><summary>Créditos das fotos</summary><ul>${fotos.map(f => `<li>${[f.titulo, f.autor, f.lic].filter(Boolean).map(esc).join(', ')}</li>`).join('')}</ul></details>` : ''}</footer>
<div class="fixa">${bt(rota, 'pin', 'Como chegar', !reserva)}${reserva ? bt(esc(reserva), 'calendario', 'Reservar', 1) : zap ? bt(zap, 'zap', 'WhatsApp') : ''}</div>
${n ? `<dialog id="dlg" aria-label="Fotos"><span id="fn"></span><button id="fx" type="button" aria-label="Fechar">${ic('x')}</button><button id="fa" type="button" aria-label="Foto anterior">${ic('esq')}</button><button id="fp" type="button" aria-label="Próxima foto">${ic('dir')}</button><div id="rolo" tabindex="0">${fotos.map(f => `<figure><img src="${R}img/${esc(f.src)}" alt="${alt(f)}" loading="lazy"><figcaption>${alt(f)}</figcaption></figure>`).join('')}</div></dialog>` : ''}
<script src="${R}pagina.js?v=3"></script><script src="${R}menu.js?v=2"></script>
</body></html>
`;
}
