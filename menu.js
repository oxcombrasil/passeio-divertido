/* Menu do site: Sobre nós em cima, as categorias no meio e o contato embaixo. Um arquivo só para a home e as páginas internas.
   As categorias abrem a home já filtrada: quem lê o endereço (#tipo-ar, #eventos, #livrarias) é a função rota(), em home.js. */
{
const raiz=new URL('.',document.currentScript.src).href,EMAIL='agenda@passeiodivertido.com.br';
{const s=document.createElement('script');s.src=raiz+'medidor.js?v=1';document.head.append(s)}
const GRUPOS=[
  ['Passeios',[['tipo-ar','Parques e natureza'],['tipo-bicho','Bichos'],['tipo-diversao','Diversão e aventura'],['tipo-ciencia','Ciência e descobertas'],['tipo-museu','Museus e arte'],['tipo-show','Circo, teatro e histórias'],['tipo-cidade','Descobrir a cidade'],['tipo-bate','Bate e volta']]],
  ['Eventos',[['eventos','Todos os eventos'],['tipo-musica','Música'],['tipo-oficina','Oficinas'],['tipo-ferias','Só nestas férias']]],
  ['Outros lugares',[['livrarias','Livrarias'],['restaurantes','Restaurantes'],['brinquedos','Lojas de brinquedos']]]];
const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
document.head.insertAdjacentHTML('beforeend',`<style>
#menu{box-sizing:border-box;position:fixed;inset:0 0 0 auto;width:min(480px,100%);max-width:none;height:100dvh;max-height:none;margin:0;padding:0;border:0;border-radius:0;background:var(--bg);color:var(--ink);box-shadow:-12px 0 50px #0a121c40}
#menu[open]{display:flex;flex-direction:column;animation:menu .22s ease-out}#menu::backdrop{background:#0a121c80}@keyframes menu{from{transform:translateX(40px);opacity:0}}
#menu a{color:inherit;text-decoration:none;border-radius:10px;display:flex;align-items:center}#menu a:hover{background:var(--faixa)}
#menu svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
#menu .m1{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px 14px 16px;border-bottom:1px solid var(--line)}#menu .m1 a{font-size:19.8px;font-weight:700;letter-spacing:-.02em;min-height:48px;padding:0 12px}
#menu .m1 button{width:48px;height:48px;border-radius:50%;border:1px solid var(--line);background:none;color:inherit;display:grid;place-items:center;padding:0;cursor:pointer}
#menu nav{flex:1 1 auto;min-height:0;overflow-y:auto;scrollbar-width:none;padding:6px 16px 18px}#menu nav::-webkit-scrollbar{display:none}
#menu h2{font-size:14px;font-weight:500;line-height:1.3;letter-spacing:0;color:var(--soft);margin:16px 12px 4px}#menu ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;column-gap:8px}
#menu li a{min-height:44px;padding:5px 12px;font-size:14.4px;font-weight:600;line-height:1.25}
#menu .m3{border-top:1px solid var(--line);padding:0 16px calc(14px + env(safe-area-inset-bottom))}#menu .m3 a{gap:12px;min-height:46px;padding:0 12px;font-size:16px}
@media(max-width:420px){#menu li a{font-size:14px}#menu ul{column-gap:0}}@media(prefers-reduced-motion:reduce){#menu[open]{animation:none}}
</style>`);
document.body.insertAdjacentHTML('beforeend',`<dialog id="menu" aria-label="Menu"><div class="m1"><a href="${raiz}sobre/">Sobre nós</a><button type="button" aria-label="Fechar menu">${ic('<path d="M6 6l12 12M18 6L6 18"/>')}</button></div>
<nav aria-label="Categorias">${GRUPOS.map(([t,l])=>`<h2>${t}</h2><ul>${l.map(([h,n])=>`<li><a href="${raiz}#${h}">${n}</a></li>`).join('')}</ul>`).join('')}</nav>
<div class="m3"><h2>Contato</h2><a href="mailto:${EMAIL}">${ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.500 7l8.500 6 8.500-6"/>')}${EMAIL}</a><a href="https://www.instagram.com/passeiodivertido/" target="_blank" rel="noopener">${ic('<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M16.800 7.200v.01"/>')}@passeiodivertido</a></div></dialog>`);
const m=document.getElementById('menu');
for(const b of document.querySelectorAll('[data-menu]'))b.onclick=()=>m.showModal();
m.onclick=e=>{const a=e.target.closest('a');
  if(a||e.target===m||e.target.closest('button'))m.close();
  /* Mesma categoria de novo: o endereço não muda, então avisa a home */
  if(a&&a.hash&&a.href===location.href){e.preventDefault();dispatchEvent(new Event('hashchange'))}};
}
