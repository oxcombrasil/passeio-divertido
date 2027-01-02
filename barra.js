/* Barra de busca das páginas internas. Mostra a busca que a pessoa deixou na home e, ao escolher uma opção, abre a home já filtrada.
   A busca viaja em sessionStorage (pd-busca), a mesma chave que home.js guarda e lê. As listas abaixo repetem as de home.js: mude nos dois. */
{
const raiz=new URL('.',document.currentScript.src).href,bar=document.getElementById('bar'),campo=k=>bar.querySelector(`[data-k="${k}"]`);
const ZN={norte:'Zona Norte',sul:'Zona Sul',leste:'Zona Leste',oeste:'Zona Oeste',centro:'Centro',arredores:'Arredores'};
const TIPOS={ar:'Parques e natureza',bicho:'Bichos',diversao:'Diversão e aventura',ciencia:'Ciência e descobertas',museu:'Museus e arte',show:'Circo, teatro e histórias',cidade:'Descobrir a cidade',bate:'Bate e volta',musica:'Música',oficina:'Oficinas',ferias:'Só nestas férias'};
const CATS={livrarias:'Livrarias',restaurantes:'Restaurantes',brinquedos:'Lojas de brinquedos'};
const VAL=[[null,'Qualquer valor'],[0,'Grátis'],[50,'Até R$\u00a050'],[100,'Até R$\u00a0100'],[200,'Até R$\u00a0200'],['mais','R$\u00a0200 ou mais']];
const DIA=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const mais=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const base=()=>mais(new Date().getHours()>=17?1:0),dt=s=>{const[a,m,d]=s.split('-');return new Date(a,m-1,d)};
const le=(o,k)=>{try{return JSON.parse(window[o].getItem(k))}catch{return null}};
const anos=i=>i===0?'bebê':i+(i===1?' ano':' anos'),Mai=t=>t.replace(/^./,c=>c.toUpperCase());
/* Tipos e outros lugares são listas, como em home.js: dá para marcar quantos quiser */
const varios=x=>Array.isArray(x)?x:x?[x]:[],soCat=()=>S.cat.length>0&&!S.tm.length,umaCat=()=>soCat()&&S.cat.length===1?S.cat[0]:'';
/* Só Bate e volta marcado: a Região fica travada em Arredores, como em home.js */
const soBate=()=>S.tm.length===1&&S.tm[0]==='bate'&&!S.cat.length;
let S,pan,aberta='',FIL=null;

function carrega(){
  const f=le('localStorage','pd-familia'),b=le('sessionStorage','pd-busca');
  S={z:'todas',i:[],ad:1,r:null,q:base(),l:'',t:'',tm:[],de:'',cat:[],g:[]};
  if(Array.isArray(f?.i)){S.i=f.i;S.ad=f.ad||1}
  /* Quem chegou direto em uma livraria, restaurante ou loja começa a busca por essa lista */
  if(b&&Array.isArray(b.i))S={...S,...b,tm:varios(b.tm),cat:varios(b.cat),de:''};else if(bar.dataset.cat){S.cat=[bar.dataset.cat];S.q=''}
  if(/^2/.test(S.q)&&S.q<mais(0))S.q=base();
  const n=le('localStorage','cp-salvos')?.length||0,a=document.getElementById('favs');a.querySelector('b').textContent=n;a.setAttribute('aria-label','Passeios salvos: '+n);
  mostra()}
const guarda=()=>{try{sessionStorage.setItem('pd-busca',JSON.stringify(S));localStorage.setItem('pd-familia',JSON.stringify({i:S.i,ad:S.ad}))}catch{}};
const vai=h=>{guarda();location.href=raiz+'#'+h};

function mostra(){
  if(soBate())S.z='todas';
  const q=S.q,c=!!umaCat(),tp=[...S.tm,...S.cat],n=S.i.length,v={tipo:!tp.length?'Passeios':tp.length>1?tp.length+' tipos':CATS[tp[0]]||TIPOS[tp[0]],onde:soBate()?ZN.arredores:ZN[S.z]||'Todo lugar',
    quando:!q?'Qualquer dia':q==='fds'?'Fim de semana':q===mais(0)?'Hoje':q===mais(1)?'Amanhã':DIA[dt(q).getDay()]+', '+dt(q).toLocaleDateString('pt-BR',{day:'numeric',month:'numeric'}),
    idade:!n?'Todas':n===1?Mai(anos(S.i[0])):n===2?S.i.map(i=>i||'bebê').join(' e ')+' anos':n+' crianças',
    valor:S.r===null?'Qualquer':S.r==='mais'?'R$\u00a0200 ou +':VAL.find(x=>x[0]===S.r)?.[1]||'Qualquer',
    periodo:{dia:'Dia',noite:'Noite'}[S.t]||'Dia e noite',
    ambiente:c?(S.g.length?S.g.length+(S.g.length>1?' escolhidos':' escolhido'):'Tudo'):{coberto:'Coberto',ar:'Ar livre'}[S.l]||'Todos'};
  for(const k in v)campo(k).querySelector('b').textContent=v[k];
  campo('ambiente').querySelector('span').textContent=c?'O que tem':'Ambiente';campo('onde').disabled=soBate();campo('idade').disabled=campo('valor').disabled=soCat();campo('ambiente').disabled=soCat()&&!c}

const bt=(m,t,on)=>`<button type="button" class="lk" data-p='${JSON.stringify(m)}' aria-pressed="${on}">${t}</button>`;
const opc=l=>`<div class="opc">${l.join('')}</div>`,ver='<div class="cr"><button type="button" class="ok" data-h="busca"><span>Ver resultados</span><span aria-label="Ir para os resultados">Ir<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></button></div>';
/* Na lista do Tipo, os nomes vão em ordem alfabética */
const abc=l=>l.sort((a,b)=>a[1].localeCompare(b[1],'pt-BR'));
const PAN={
tipo:()=>{const op=(k,l)=>opc(abc(Object.entries(l)).map(([v,t])=>`<button type="button" class="lk" data-${k}="${v}" aria-pressed="${S[k].includes(v)}">${t}</button>`));
  return '<h2>O que vocês procuram?</h2><h3>Passeios <small>marque quantos quiser</small></h3>'+op('tm',TIPOS)+'<h3>Outros lugares</h3>'+op('cat',CATS)+ver},
onde:()=>'<h2>Onde procurar?</h2>'+opc(['<button type="button" class="lk" data-h="perto">Perto de mim</button>',...[['todas','Todo lugar'],...Object.entries(ZN)].map(([v,t])=>bt({z:v},t,S.z===v))]),
quando:()=>'<h2>Quando vocês vão?</h2>'+opc([[mais(0),'Hoje'],[mais(1),'Amanhã'],['fds','Fim de semana'],['','Qualquer dia']].map(([v,t])=>bt({q:v},t,S.q===v)))+`<label class="dat">Ou escolha a data<input type="date" min="${mais(0)}" max="${mais(365)}"></label>`,
idade:()=>`<h2>Quantos anos eles têm?</h2><p>Toque na idade de cada criança.</p><div class="ids">${Array.from({length:15},(_,i)=>`<button type="button" class="lk" data-i="${i}" aria-label="${anos(i)}" aria-pressed="${S.i.includes(i)}">${i||'Bebê'}</button>`).join('')}</div><h3>Adultos</h3>${opc([1,2,3,4].map(a=>`<button type="button" class="lk" data-ad="${a}" aria-pressed="${S.ad===a}">${a}</button>`))}${ver}`,
valor:()=>'<h2>Quanto querem gastar?</h2><p>Valor total da família.</p>'+opc(VAL.map(([v,t])=>bt({r:v},t,S.r===v))),
periodo:()=>'<h2>De dia ou à noite?</h2>'+opc([['','Dia e noite'],['dia','Dia'],['noite','Noite, depois das 19h']].map(([v,t])=>bt({t:v},t,S.t===v))),
ambiente:()=>!umaCat()?'<h2>Coberto ou ao ar livre?</h2>'+opc([['','Todos'],['coberto','Coberto'],['ar','Ar livre']].map(([v,t])=>bt({l:v},t,S.l===v))):'<h2>O que não pode faltar?</h2>'+(FIL?opc(Object.entries(FIL[umaCat()]).map(([v,t])=>`<button type="button" class="lk" data-g="${v}" aria-pressed="${S.g.includes(v)}">${t}</button>`)):'<p>Carregando…</p>')+ver};

/* As opções de "O que tem" vêm de lugares.js, que só é baixado quando a pessoa abre esse campo */
const filtros=()=>{if(FIL)return;const s=document.createElement('script');s.src=raiz+'lugares.js?v=7';s.onload=()=>{FIL=FILTROS;if(pan.open&&aberta==='ambiente')pinta()};document.body.append(s)};
function pinta(){const at=document.activeElement,l=[...pan.querySelectorAll('button')],k=l.indexOf(at);pan.innerHTML=PAN[aberta]();if(aberta==='tipo')for(const o of pan.querySelectorAll('.opc'))for(const c of[2,3])o.style.setProperty('--l'+c,Math.ceil(o.children.length/c));pan.setAttribute('aria-label',pan.querySelector('h2').textContent);if(k>=0)pan.querySelectorAll('button')[k]?.focus()}
function abre(k){aberta=k;if(k==='ambiente'&&umaCat())filtros();pinta();pan.classList.toggle('lg2',k==='tipo');pan.classList.toggle('tipo',k==='tipo');campo(k).setAttribute('aria-expanded',true);pan.showModal();
  const r=campo(k).getBoundingClientRect(),L=document.documentElement.clientWidth;
  pan.style.top=Math.max(12,Math.min(r.bottom+12,innerHeight-pan.offsetHeight-12))+'px';pan.style.left=Math.max(12,Math.min(r.left,L-pan.offsetWidth-12))+'px';
  (pan.querySelector('[aria-pressed=true]')||pan.querySelector('button')).focus()}

document.body.insertAdjacentHTML('beforeend','<dialog id="pan"></dialog>');pan=document.getElementById('pan');
for(const c of bar.querySelectorAll('.cp'))c.onclick=()=>abre(c.dataset.k);
pan.addEventListener('close',()=>campo(aberta).setAttribute('aria-expanded',false));
pan.onclick=e=>{const b=e.target.closest('button');
  if(!b){const r=pan.getBoundingClientRect();if(e.target===pan&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))pan.close();return}
  const d=b.dataset;
  if(d.h)return vai(d.h);
  if(d.p){S={...S,...JSON.parse(d.p)};return vai('busca')}
  if(d.i)S.i=S.i.includes(+d.i)?S.i.filter(i=>i!==+d.i):[...S.i,+d.i].sort((a,b)=>a-b);
  for(const k of['tm','cat'])if(d[k]){S[k]=S[k].includes(d[k])?S[k].filter(x=>x!==d[k]):[...S[k],d[k]];S.g=[]}
  if(d.ad)S.ad=+d.ad;
  if(d.g)S.g=S.g.includes(d.g)?S.g.filter(g=>g!==d.g):[...S.g,d.g];
  mostra();guarda();pinta()};
pan.addEventListener('change',e=>{const i=e.target;if(i.type==='date'&&i.value&&i.validity.valid){S.q=i.value;vai('busca')}});

/* Ao rolar, a barra fica presa no alto e ganha o logo e o menu, que saíram da tela com o cabeçalho */
const gruda=()=>bar.classList.toggle('fixo',document.querySelector('.topo').getBoundingClientRect().bottom<8);
/* Recarregar a página limpa os filtros, como em home.js */
{const tn=performance.getEntriesByType('navigation')[0]?.type,re=tn==='reload';try{if(re||(tn==='navigate'&&!document.referrer.startsWith(location.origin+'/')&&sessionStorage.getItem('pd-busca'))){sessionStorage.removeItem('pd-busca');localStorage.removeItem('pd-familia')}}catch{}}
addEventListener('scroll',gruda,{passive:true});addEventListener('pageshow',()=>{if(pan.open)pan.close();carrega();gruda()});addEventListener('salvos',carrega);carrega();gruda();
}
