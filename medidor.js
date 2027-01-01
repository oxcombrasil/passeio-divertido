/* Medidor de visitas (GoatCounter): sem cookies e sem dados pessoais. Os números ficam no painel com login em https://passeiodivertido.goatcounter.com.
   Quem carrega este arquivo é menu.js, que está em todas as páginas. Só conta no endereço oficial.
   Além das visitas, conta os cliques que saem do site. Nas páginas de passeios/ e lugares/, o nome traz o lugar: clique/museu-catavento/whatsapp */
if(location.hostname==='passeiodivertido.com.br'){
const CONTA='https://passeiodivertido.goatcounter.com/count';
const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter=CONTA;document.head.append(s);

const TIPOS=[[/^tel:/,'telefone'],[/^mailto:/,'email'],[/\/\/wa\.me\/\?/,'compartilhar'],[/\/\/(wa\.me|api\.whatsapp\.com)\//,'whatsapp'],[/\/\/(www\.)?instagram\.com\//,'instagram'],[/\/\/(www\.)?waze\.com\//,'waze'],[/\/\/(www\.)?google\.com\/maps/,'mapa']];
document.addEventListener('click',e=>{
  const a=e.target.closest?.('a[href]');if(!a||!window.goatcounter?.count)return;
  const u=a.href,t=TIPOS.find(([r])=>r.test(u))?.[1]||(/^https?:/.test(u)&&a.host!==location.host?'site':'');
  if(!t)return;
  const nosso=/instagram\.com\/passeiodivertido\/?$|@passeiodivertido\.com\.br/.test(u),lugar=location.pathname.match(/^\/(?:passeios|lugares)\/([^/]+)/)?.[1];
  goatcounter.count({path:`clique/${nosso?'passeio-divertido':lugar||'geral'}/${t}`,title:`Clique em ${t}`,event:true})},true);
}
