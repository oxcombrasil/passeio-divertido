// Página de cada passeio: galeria, conta da família, salvar e avaliações. O HTML sai de scripts/pagina.mjs.
{
const $=i=>document.getElementById(i),P=typeof PASSEIOS==='undefined'?null:PASSEIOS.find(p=>p.im===document.body.dataset.passeio);
if($('fotos')){
const F=$('fotos'),R=$('rolo'),n=F.children.length,pos=e=>Math.round(e.scrollLeft/e.clientWidth);
const num=()=>$('fn').textContent=n>1?`${pos(R)+1} de ${n}`:'',vai=(i,b='smooth')=>R.scrollTo({left:((i+n)%n)*R.clientWidth,behavior:b});
if($('cont'))F.addEventListener('scroll',()=>{$('cont').textContent=`${pos(F)+1} de ${n}`;if($('aut'))$('aut').textContent=F.children[pos(F)].dataset.autor},{passive:true});
R.addEventListener('scroll',num,{passive:true});
const abre=i=>{$('dlg').showModal();vai(i,'instant');num()};
F.onclick=e=>{const b=e.target.closest('button');if(b)abre(+b.dataset.i)};if($('abre'))$('abre').onclick=()=>abre(0);
$('fa').hidden=$('fp').hidden=n<2;$('fx').onclick=()=>$('dlg').close();$('fa').onclick=()=>vai(pos(R)-1);$('fp').onclick=()=>vai(pos(R)+1);
$('dlg').addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();vai(pos(R)+d)}});
}

const hoje=new Date().toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'}),[a,m,d]=hoje.split('-');
document.querySelector(`[data-d="${new Date(a,m-1,d).getDay()}"]`)?.setAttribute('aria-current','date');
const ate=$('fim')?.dataset.ate;if(ate&&ate<hoje)$('fim').hidden=false;

if(P){
  // Salvos: a mesma lista do coração dos cartões, só neste navegador
  const le=()=>{try{return JSON.parse(localStorage.getItem('cp-salvos'))||[]}catch{return[]}};
  const pinta=s=>{$('sal').setAttribute('aria-pressed',s);$('sal').querySelector('span').textContent=s?'Salvo neste aparelho':'Salvar neste aparelho'};pinta(le().includes(P.n));
  $('sal').onclick=()=>{const l=le(),s=!l.includes(P.n);try{localStorage.setItem('cp-salvos',JSON.stringify(s?[...l,P.n]:l.filter(x=>x!==P.n)));pinta(s);dispatchEvent(new Event('salvos'))}catch{}};

  // Conta da família. P já vem com o preço de hoje (passeios.js)
  const rs=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2}),cada=v=>v?rs(v)+' cada':'Grátis';
  if(P.gp)$('calc').innerHTML=`<p class="gratis">${rs(P.gp)}</p><p class="leg">Valor para o grupo.</p>`;
  else if(P.ap);
  else if(P.a||(P.c||[]).some(f=>f[1])){
    let ini=0;const G=[['Adultos',P.a,2]];
    for(const[t,v]of P.c||[[14,P.a]]){G.push([ini?(ini===t?t+' anos':`${ini} a ${t} anos`):P.c?`Até ${t} anos`:'Crianças',v,ini<=7&&t>=7?1:0]);ini=t+1}
    $('calc').innerHTML=`<div class="calc">${G.map((g,i)=>`<div class="li"><span>${g[0]}<small>${cada(g[1])}</small></span><button type="button" data-g="${i}" data-v="-1" aria-label="Menos: ${g[0]}">−</button><output id="g${i}"></output><button type="button" data-g="${i}" data-v="1" aria-label="Mais: ${g[0]}">+</button></div>`).join('')}<div class="tot"><span>Total da família</span><output id="tot"></output></div></div>`;
    const soma=()=>{G.forEach((g,i)=>{$('g'+i).textContent=g[2];const[x,y]=document.querySelectorAll(`[data-g="${i}"]`);x.disabled=!g[2];y.disabled=g[2]>8});$('tot').textContent=rs(Math.round(G.reduce((t,g)=>t+g[1]*g[2],0)*100)/100)};soma();
    $('calc').onclick=e=>{const b=e.target.closest('button');if(b){G[b.dataset.g][2]+=+b.dataset.v;soma()}};
  }

  const avs=()=>{const h=AV.detalhe(P.n);$('avs').hidden=!h;$('avs').innerHTML=h};avs();document.addEventListener('avaliacoes',avs);
}

// Quadro oficial do Instagram: carrega sozinho quando a pessoa chega perto da seção ao rolar. O botão "Abrir no Instagram" fica sempre na página
if($('igq'))new IntersectionObserver((v,o)=>{
  if(!v.some(e=>e.isIntersecting))return;o.disconnect();
  const q=$('igq'),w=Math.round(q.clientWidth),f=document.createElement('iframe');let ok=false;
  f.scrolling='no';f.title=`Publicações de @${q.dataset.ig} no Instagram`;f.style.height=Math.round(195+w*2/3)+'px';
  f.src=`https://www.instagram.com/${q.dataset.ig}/embed/?cr=1&v=14&wp=${w}`;
  const falhou=()=>{if(ok)return;ok=true;q.remove();document.querySelector('.igr')?.remove();$('igm').textContent='Não foi possível carregar as publicações aqui. Toque em "Abrir no Instagram".'};
  addEventListener('securitypolicyviolation',e=>{if(/instagram/.test(e.blockedURI))falhou()});
  addEventListener('message',e=>{if(e.source!==f.contentWindow||e.origin!=='https://www.instagram.com')return;ok=true;
    try{const d=JSON.parse(e.data),h=d.type==='MEASURE'&&+d.details.height;if(h>100&&h<1500)f.style.height=h+2+'px'}catch{}});
  setTimeout(falhou,10000);q.replaceChildren(f)},{rootMargin:'500px 0px'}).observe($('igq'));
}
