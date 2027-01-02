/* Home do site. Os dados vêm de passeios.js e fotos.js, gerados a partir do painel. */
{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ic=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const PINO=ic('<path d="M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>'),SETA=ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),CORA=ic('<path d="M12 20.500 4 12.600A5 5 0 0 1 12 6.600a5 5 0 0 1 8 6z"/>'),RIR=ic('<circle cx="12" cy="12" r="9"/><path d="M8 14c2 3 6 3 8 0M9 9v.5M15 9v.5"/>'),CAL=ic('<path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/>');
const ZN={norte:'Zona Norte',sul:'Zona Sul',leste:'Zona Leste',oeste:'Zona Oeste',centro:'Centro',arredores:'Arredores'};
const TEMAS=[['ar','Parques e natureza','Gramado, parquinho, trilha e água. Leve lanche, protetor e uma troca de roupa.'],['bicho','Bichos de perto','De cobras a tubarões, para quem adora perguntar o nome de tudo.'],['diversao','Diversão e aventura','Montanha-russa, kart, cama elástica e muita energia para gastar.'],['ciencia','Ciência e descobertas','Planetas, experiências e salas para mexer em tudo.'],['museu','Museus e arte','Futebol, palavras, história e exposições. Boa parte tem um dia de entrada grátis.'],['show','Circo, teatro e histórias','Para dar risada, ver um espetáculo e ouvir uma boa história.'],['cidade','Descobrir a cidade','São Paulo vista do alto, do trem e a pé.'],['bate','Bate e volta','Cidades perto da capital para passar o dia fora.']];
const TIPOS={ar:'Parques e natureza',bicho:'Bichos',diversao:'Diversão e aventura',ciencia:'Ciência e descobertas',museu:'Museus e arte',show:'Circo, teatro e histórias',cidade:'Descobrir a cidade',bate:'Bate e volta',musica:'Música',oficina:'Oficinas',ferias:'Só nestas férias'};
/* No celular o campo Tipo é estreito e mostra o nome curto */
const CURTO={ar:'Parques',bicho:'Bichos',diversao:'Diversão',ciencia:'Ciência',museu:'Museus',show:'Circo e teatro',cidade:'A cidade',ferias:'Férias',brinquedos:'Brinquedos'};
/* Lugares e programações de outro tema que também têm música ou oficina */
const EVT={musica:1,oficina:1},ehTipo=(p,t)=>p.tm===t||!!p.tx?.includes(t);
/* Os destaques entram em ordem sorteada a cada visita, e o primeiro nunca é o mesmo da visita anterior */
const DEST=[...DESTAQUES];for(let i=DEST.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[DEST[i],DEST[j]]=[DEST[j],DEST[i]]}
try{if(DEST.length>1&&DEST[0][0]===localStorage.getItem('cp-destaque'))DEST.push(DEST.shift());localStorage.setItem('cp-destaque',DEST[0][0])}catch{}
/* Os eventos também: cada um ganha um número sorteado a cada visita, e o que abre a faixa vai para o fim na visita seguinte */
const SORTE=new Map(PASSEIOS.map(p=>[p.im,Math.random()]));try{const u=localStorage.getItem('cp-evento');if(SORTE.has(u))SORTE.set(u,1)}catch{}
const DIA=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];

/* Centro aproximado de cada bairro, para ordenar o "Perto de mim". Bairro que não estiver aqui vai para o fim da lista. */
const GEO={'Pacaembu':[-23.543,-46.665],'Butantã':[-23.567,-46.719],'Alto de Pinheiros':[-23.546,-46.724],'Barra Funda':[-23.53,-46.67],'Parque Dom Pedro II':[-23.544,-46.628],'Luz':[-23.535,-46.635],'Avenida Paulista':[-23.563,-46.655],'Aclimação':[-23.573,-46.631],'Horto Florestal':[-23.46,-46.636],'Carandiru':[-23.508,-46.625],'Jaraguá':[-23.457,-46.766],'Itaquera':[-23.573,-46.465],'Tatuapé':[-23.556,-46.562],'Mooca':[-23.549,-46.613],'Vila Mariana':[-23.587,-46.65],'Ipiranga':[-23.586,-46.61],'Água Funda':[-23.645,-46.625],'Jurubatuba':[-23.678,-46.699],'Parque Colonial':[-23.713,-46.68],'Água Branca':[-23.525,-46.685],'Pinheiros':[-23.565,-46.693],'Vila Madalena':[-23.555,-46.688],'Jardim Europa':[-23.573,-46.677],'Liberdade':[-23.557,-46.635],'Centro Histórico':[-23.546,-46.633],'Vila Prudente':[-23.584,-46.582],'São Miguel Paulista':[-23.495,-46.444],'Morumbi':[-23.62,-46.7],'Vila Olímpia':[-23.595,-46.686],'Moema':[-23.601,-46.665],'Panamby':[-23.632,-46.722],'Embu das Artes':[-23.649,-46.852],'São Roque':[-23.529,-47.135],'Guararema':[-23.415,-46.035],'Jundiaí':[-23.186,-46.884],'Itu':[-23.264,-47.299],'Santos':[-23.96,-46.33],'Vinhedo':[-23.098,-47.01],'Cotia':[-23.6,-46.88],'São Bernardo do Campo':[-23.77,-46.52],'Atibaia':[-23.117,-46.55],'Holambra':[-22.633,-47.056],'Santana de Parnaíba':[-23.444,-46.918],'Campinas':[-22.89,-47.05],'Santo André':[-23.66,-46.53],'Pompeia':[-23.533,-46.685],'Vila Clementino':[-23.598,-46.645],'Chácara Santo Antônio':[-23.631,-46.703],'Bixiga':[-23.559,-46.646],'Higienópolis':[-23.545,-46.656],'Vila Leopoldina':[-23.528,-46.733],'Jardim Anália Franco':[-23.558,-46.556],'Perdizes':[-23.537,-46.672],'Bela Vista':[-23.559,-46.65],'Bom Retiro':[-23.528,-46.638],'República':[-23.546,-46.644],'Consolação':[-23.549,-46.647],'Guarulhos':[-23.45,-46.53],'Barueri':[-23.5,-46.85],'Santana':[-23.502,-46.625],'Santo Amaro':[-23.652,-46.71],'Itaim Bibi':[-23.584,-46.678],'Interlagos':[-23.69,-46.695],'Vila das Mercês':[-23.615,-46.605],'Tucuruvi':[-23.48,-46.605],'Vila Guilherme':[-23.513,-46.612],'Parque São Jorge':[-23.535,-46.565],'Vila Formosa':[-23.565,-46.545],'Vila Maria':[-23.513,-46.585],'Cambuci':[-23.568,-46.62],'Vila Nova Conceição':[-23.595,-46.672],'Vila Cordeiro':[-23.62,-46.698],'Alto da Boa Vista':[-23.645,-46.695],'Jardim Íris':[-23.505,-46.72],'Centro':[-23.545,-46.63],'Jardim Paulista':[-23.57,-46.66],'Lauzane Paulista':[-23.475,-46.645],'Jardins':[-23.565,-46.67],'Aricanduva':[-23.566,-46.505],'Indianópolis':[-23.61,-46.655]};
const POS={paranapiacaba:[-23.777,-46.302]};

/* Outros lugares (lugares.js): cada opção só aparece quando a lista estiver no site */
const LUG=typeof LIVRARIAS==='undefined'?{}:{livrarias:{n:'Livrarias',u:'livraria',v:'livrarias',l:LIVRARIAS},restaurantes:{n:'Restaurantes',u:'restaurante',v:'restaurantes',l:RESTAURANTES},brinquedos:{n:'Lojas de brinquedos',u:'loja',v:'lojas',l:BRINQUEDOS}};
for(const k in LUG)LUG[k].tg=FILTROS[k];
const LIV=[],CATS={};for(const k in LUG)if(LUG[k].l.length){CATS[k]=LUG[k].n;for(const v of LUG[k].l){v.c=k;LIV.push(v)}}
/* A livraria que já estava entre os passeios passa para a faixa de baixo */
for(const v of LIV)if(v.jaNoSite){const k=PASSEIOS.findIndex(p=>p.im===v.jaNoSite);if(k>=0)PASSEIOS.splice(k,1)}

const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dt=s=>{const[a,m,d]=s.split('-');return new Date(a,m-1,d)},mais=n=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)};
const agora=()=>{const d=new Date();return d.getHours()+d.getMinutes()/60};
/* Depois das 17h quase tudo já fechou, então o site abre em "Amanhã" */
const BASE=()=>mais(agora()>=17?1:0);
const PADRAO=()=>({z:'todas',i:[],ad:1,r:null,q:BASE(),l:'',t:'',tm:[],de:'',cat:[],g:[]});
/* tm (tipos de passeio) e cat (livrarias, restaurantes, lojas) são listas: a pessoa marca quantos quiser, e nada marcado vale como todos os passeios.
   soCat: só outros lugares marcados. umaCat: um único deles, e aí o campo Ambiente vira "O que tem". soEvt: só tipos que são eventos */
const varios=x=>Array.isArray(x)?x:x?[x]:[],soCat=s=>s.cat.length>0&&!s.tm.length,umaCat=s=>soCat(s)&&s.cat.length===1?s.cat[0]:'',soEvt=s=>s.tm.length>0&&s.tm.every(t=>EVT[t]);
const junta=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' e '+l.at(-1);
/* Bate e volta é sempre fora da cidade. Sozinho, ele trava a Região em Arredores. Junto com outros tipos, a zona vale só para os outros */
const soBate=s=>s.tm.length===1&&s.tm[0]==='bate'&&!s.cat.length,semZona=s=>soBate(s)?{...s,z:'todas',de:''}:s;
/* Busca guardada, talvez por uma versão antiga do site, em que tm e cat eram um texto só */
const arruma=b=>semZona({...b,tm:varios(b.tm).filter(t=>TIPOS[t]),cat:varios(b.cat).filter(c=>CATS[c])});
let aqui=null,avisoGeo='';
let S=PADRAO(),sal=[],soSal=false,cur=0,aberta='',cat=Object.keys(CATS)[0],abertos=new Set();
const guarda=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},pega=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};

/* Horário do dia, lido do texto que já existe em cada passeio: [abre, fecha, última entrada] */
const DN=['domingo','segunda','terca','quarta','quinta','sexta','sabado'];
const num=t=>/meia-noite/.test(t)?24:(([,h,m])=>+h+(m||0)/60)(t.match(/(\d+)h(\d\d)?/));
const HORA='(?:\\d+h(?:\\d\\d)?|meia-noite)';
function horas(p,dia){
  if(!p.h)return null;
  for(const f of p.h.split(/\. /)){const m=f.match(new RegExp(`^(.*?)(${HORA}) (?:às|à) (${HORA})`));if(!m)continue;
    const t=m[1].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');let ds=[];
    if(/todos os dias/.test(t))ds=[0,1,2,3,4,5,6];else{
      const s=t.replace(/fim de semana/,'sabado, domingo').replace(/(domingo|segunda|terca|quarta|quinta|sexta|sabado)s? a (domingo|segunda|terca|quarta|quinta|sexta|sabado)/g,(_,a,b)=>{let i=DN.indexOf(a),r=[a];while(DN[i]!==b){i=(i+1)%7;r.push(DN[i])}return r.join(' ')});
      ds=DN.flatMap((n,k)=>s.includes(n)?[k]:[])}
    if(!ds.includes(dia))continue;
    const a=num(m[2]),t2=f.match(new RegExp(` e (${HORA}) (?:às|à) (${HORA})`));const so=p.h.match(new RegExp(`(?:^|\\. )${DIA[dia]}, até (${HORA})`,'i'));if(so)m[3]=so[1];let z=num(t2?t2[2]:m[3]);if(z<=a)z+=24;const u=f.match(new RegExp(`(?:entrada|ingresso|bilheteria)(?: às| até) (${HORA})`));
    return{a,z,u:u?num(u[1]):z,x:`${m[2]} às ${m[3]}${t2?` e ${t2[1]} às ${t2[2]}`:''}`.replace(/às (?=[01]h|meia)/g,'à ')}}
  return null}
const FERIADO=/12-(24|25|31)|01-(01|25)$/;
const duvida=(p,q)=>p.conf||FERIADO.test(q.slice(5));
function abre(p,q){const d=dt(q).getDay();if((p.de&&q<p.de)||(p.ate&&q>p.ate)||(p.d&&!p.d.includes(d))||(p.dl&&!p.dl.includes(q))||(p.fecha||[]).includes(q.slice(5)))return false;
  if(q===mais(0)){const h=horas(p,d);if(h&&agora()>=Math.min(h.u,h.z-.5))return false}return true}
/* Sugestão do dia: a mesma para todo mundo, sem sorteio. Entre os que abrem no dia, com horário certo e foto do próprio lugar, vai o que está há mais tempo sem aparecer.
   Como no resto do site, a partir das 17h (em São Paulo, UTC-3) já vale o dia seguinte: somar 4 horas ao UTC vira a data nessa hora */
function sugestao(){const fim=new Date(Date.now()+144e5).toISOString().slice(0,10),vez=new Map();let r=null;
  const vale=(p,q)=>{const d=dt(q).getDay();return!!p.d&&!p.conf&&!p.sn&&p.d.includes(d)&&!(p.de&&q<p.de)&&!(p.ate&&q>p.ate)&&!(p.dl&&!p.dl.includes(q))&&!(p.fecha||[]).includes(q.slice(5))};
  const l=PASSEIOS.filter(p=>FOTOS[p.im]?.real);
  for(let d=new Date(2027,0,1),n=1;iso(d)<=fim;d.setDate(d.getDate()+1),n++){const q=iso(d);let a=l.filter(p=>vale(p,q));if(!a.length)a=PASSEIOS.filter(p=>vale(p,q));
    r=a.reduce((x,p)=>!x||(vez.get(p)||0)<(vez.get(x)||0)?p:x,null);if(r)vez.set(r,n)}
  return r}
const datas=q=>{if(!q)return[];if(q!=='fds')return[q];const w=new Date().getDay();return w===0?[mais(0)]:[mais(6-w),mais(7-w)]};

const rs=v=>v===0?'Grátis':'R$\u00a0'+v.toLocaleString('pt-BR',{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2});
const crianca=(p,i)=>p.c?(p.c.find(f=>i<=f[0])||[0,p.a])[1]:p.a;
const filhos=s=>s.i.length?s.i:null,maxC=p=>p.c?Math.max(...p.c.map(f=>f[1])):p.a;
const cheio=(p,s)=>{const f=filhos(s);return p.gp?p.gp:Math.round((p.a*s.ad+(f?f.reduce((t,i)=>t+crianca(p,i),0):maxC(p)))*100)/100};
const gratisEm=(p,q)=>{const d=dt(q);return(p.g||[]).includes(d.getDay())||!!(p.g1&&d.getDay()===0&&d.getDate()<=7)};
const livres=(p,s)=>datas(s.q).filter(q=>abre(p,q)&&gratisEm(p,q));
const custo=(p,s)=>livres(p,s).length?0:cheio(p,s);
const abreNoite=(p,q)=>!!(p.sn||p.nt)&&!(p.nt?.includes&&q&&!p.nt.includes(dt(q).getDay()));
const km=(b,im)=>{const o=S.de&&aqui,g=POS[im]||GEO[b];if(!o||!g)return 999;const y=(g[0]-o[0])*111,x=(g[1]-o[1])*102;return Math.hypot(x,y)};

function serve(p,s,semData){
  if(s.z!=='todas'&&p.z!=='todas'&&p.z!==s.z&&!(s.tm.includes('bate')&&ehTipo(p,'bate')))return false;
  if(!s.i.every(i=>i>=p.id[0]&&i<=(p.id[1]??99)))return false;
  if(s.tm.length&&!s.tm.some(t=>ehTipo(p,t)))return false;
  if(s.l&&p.t!==s.l&&!(s.l==='ar'&&p.t==='misto'))return false;
  if(s.t==='dia'&&p.sn)return false;
  if(p.ate&&p.ate<mais(0))return false;
  let ds=datas(s.q);
  if(s.t==='noite'){if(!abreNoite(p,''))return false;if(!semData)ds=ds.filter(q=>abreNoite(p,q))}
  if(!semData&&s.q&&!ds.some(q=>abre(p,q)))return false;
  if(s.r==='mais')return custo(p,s)>=200;
  return s.r===null||custo(p,s)<=s.r||(!s.q&&!!(p.g||p.g1))}
const nota=p=>S.de?km(p.b,p.im)+(p.conf?5:0):(IDEIAS.indexOf(p.im)+1||900)+(p.conf?500:0);
const ordena=l=>[...l].sort((a,b)=>nota(a)-nota(b));
const ehEv=p=>!!p.ev||p.tm==='ferias';
const acha=s=>PASSEIOS.filter(p=>!ehEv(p)&&serve(p,s));
/* Primeiro dia em que o evento acontece, a partir da data escolhida; o que já passou dela vai para o fim */
const proxima=(p,q)=>{const a=datas(q)[0]||mais(0),d=dt(a);for(let k=0;k<120;k++){const x=iso(d);if(abre(p,x))return x;d.setDate(d.getDate()+1)}return'9'+(p.de||'')};
/* Na data em que o site abre, ou em qualquer dia, a ordem é a sorteada. Quem escolhe outra data vê primeiro o que acontece nela, com sorteio só entre os do mesmo dia */
const eventos=s=>{const livre=!s.q||s.q===BASE(),x=(a,b)=>a<b?-1:a>b?1:0;return PASSEIOS.filter(p=>ehEv(p)&&serve(p,s,true)).map(p=>{const d=proxima(p,s.q);return[livre&&d<'9'?'':d,SORTE.get(p.im),p]}).sort((a,b)=>x(a[0],b[0])||a[1]-b[1]).map(x=>x[2])};
/* Seis ideias variadas: no máximo duas do mesmo tipo e duas da mesma zona, enquanto der */
function ideias(l){const o=ordena(l),r=[],n=(k,v)=>r.filter(p=>p[k]===v).length;
  if(!S.de)for(const p of o)if(r.length<6&&n('tm',p.tm)<2&&(S.z!=='todas'||n('z',p.z)<2))r.push(p);
  for(const p of o)if(r.length<6&&!r.includes(p))r.push(p);return r}

const anos=i=>i===0?'bebê':i+(i===1?' ano':' anos');
const curta=q=>dt(q).toLocaleDateString('pt-BR',{day:'numeric',month:'numeric'});
const quando=q=>!q?'qualquer dia':q==='fds'?'o fim de semana':q===mais(0)?'hoje':q===mais(1)?'amanhã':DIA[dt(q).getDay()]+', '+curta(q);
const Mai=t=>t.replace(/^./,c=>c.toUpperCase());
const idade=p=>p.id[1]===undefined?(p.id[0]?`A partir de ${p.id[0]} ${p.id[0]===1?'ano':'anos'}`:'Livre'):(p.id[0]===0?'Até '+p.id[1]:p.id[0]+' a '+p.id[1])+' anos';
const longa=s=>dt(s).toLocaleDateString('pt-BR',{day:'numeric',month:'long'});
/* Datas soltas que ainda não passaram: "16, 23 e 30 de janeiro" */
const soltas=p=>{const l=p.dl.filter(q=>q>=mais(0)),n=l.map(q=>dt(q).getDate());return l.length?`${n.length>1?n.slice(0,-1).join(', ')+' e ':''}${longa(l.at(-1))}`:'Até '+longa(p.ate)};
const periodo=p=>p.de&&p.de===p.ate?Mai(DIA[dt(p.de).getDay()])+', '+longa(p.de):p.dl&&p.dl.length<7&&p.de.slice(0,7)===p.ate.slice(0,7)?soltas(p):p.de&&p.de>mais(0)?`${p.de.slice(0,7)===p.ate.slice(0,7)?dt(p.de).getDate():longa(p.de)} a ${longa(p.ate)}`:'Até '+longa(p.ate);
/* Selo de preço: valor da família quando a idade foi escolhida; senão, o do adulto */
function selo(p){const v=cheio(p,S),g=livres(p,S);
  if(v===0)return[p.extra?'Entrada grátis':'Grátis',1];
  if(g.length)return['Grátis '+(S.q==='fds'?(dt(g[0]).getDay()?'no sábado':'no domingo'):g[0]===mais(0)?'hoje':g[0]===mais(1)?'amanhã':'neste dia'),1];
  if(p.gp)return[rs(p.gp)+' o grupo'];
  if(p.ap)return['A partir de '+rs(filhos(S)?v:p.a)+(filhos(S)&&S.ad+filhos(S).length>1?' a família':'')];
  return[filhos(S)?rs(v)+(S.ad+filhos(S).length>1?' a família':''):p.a?'Adulto '+rs(p.a):'Criança '+rs(maxC(p))]}
function situacao(p){
  if(ehEv(p))return[periodo(p),p.conf?'du':''];
  if(S.q==='fds'){const a=datas('fds').filter(q=>abre(p,q));if(!a.length)return['Fechado no fim de semana','no'];if(a.some(q=>duvida(p,q)))return['Confirme o horário','du'];return[a.length>1?'Sábado e domingo':datas('fds').length===1?'Hoje':dt(a[0]).getDay()?'Só no sábado':'Só no domingo','']}
  let q=S.q||mais(0);
  if(!abre(p,q)){if(p.d)for(let k=1;k<9;k++)if(abre(p,mais(k))){q=mais(k);return[(k===1?'Abre amanhã':'Abre '+DIA[dt(q).getDay()]),'no']}return['Confira as datas','du']}
  const n=q===mais(0)?'Hoje':q===mais(1)?'Amanhã':Mai(DIA[dt(q).getDay()]);
  if(duvida(p,q)||!p.d)return[n+', confirme o horário','du'];
  const h=horas(p,dt(q).getDay());return[h?`${n}, ${h.x}`:'Aberto '+n.toLowerCase(),'']}
const lugar=p=>(p.z==='todas'?'Toda a cidade':p.z==='arredores'?p.b:p.b+', '+ZN[p.z].replace('Zona ',''))+(S.de&&p.z!=='arredores'&&km(p.b,p.im)<900?`, a uns ${Math.max(1,Math.round(km(p.b,p.im)))} km`:'');
const foto=p=>`img/${FOTOS[p.im]?.arq||p.im+'.jpg'}`,url=im=>`passeios/${im}/`;
const heart=n=>`<button class="ro sv" type="button" data-sal="${esc(n)}" aria-pressed="${sal.includes(n)}" aria-label="Salvar ${esc(n)}">${CORA}</button>`;
const cartao=p=>{const[s,g]=selo(p),[t,k]=situacao(p);return `<article class="cd"><img src="${foto(p)}" alt="" loading="lazy"><a class="ab" href="${url(p.im)}"><h3>${esc(p.n)}</h3><span class="st ${k}">${t}</span><span>${RIR}${idade(p)}</span><span>${PINO}${esc(lugar(p))}</span>${AV.selo(p.n)}</a><span class="tg${g?' gt':''}">${s}</span>${heart(p.n)}</article>`};
const evento=p=>`<article class="ev"><img src="${foto(p)}" alt="" loading="lazy"><a href="${url(p.im)}"><strong>${periodo(p)}</strong><h3>${esc(p.n)}</h3><p>${esc(p.x)}</p><small>${selo(p)[0]}, ${idade(p).toLowerCase()}, ${esc((p.lo?p.lo+', ':'')+(p.z==='todas'?p.b:lugar(p)))}</small></a>${heart(p.n)}</article>`;

/* Livrarias, restaurantes e lojas: enquanto não há foto, a capa é um desenho */
const cor=v=>`--c:${CORES[v.co][0]};--t:${CORES[v.co][1]}`,pagina=v=>v.jaNoSite?url(v.jaNoSite):`lugares/${v.sl}/`;
const capa=v=>{const[t,k]=situacao(v),m=v.mc,i=!m&&v.im&&`<img src="img/${v.im}" alt="" loading="lazy">`;return `<article class="cd${i?'':' lv'}${m?' mc'+(m[4]||'')+(m[0]?'':' sf')+(m[3]==='#fff'?'':' es'):''}" style="${m?`--c:${m[2]};--t:${m[3]}`:cor(v)}">${i||''}${m?`<img class="fd" src="${m[5]}" alt="">`:''}${m&&m[0]?`<img src="img/${m[0]}" alt="" loading="lazy">`:''}<a class="ab" href="${pagina(v)}"><h3>${esc(v.n)}</h3>${i?'':`<span class="cap">${m?`<img src="img/${m[1]}" alt="" loading="lazy">`:`<svg viewBox="0 0 100 100" aria-hidden="true">${DESENHOS[v.m]}</svg>`}</span>`}<span class="st ${k}">${t}</span><span>${PINO}${esc(v.b)}${S.de&&km(v.b)<900?`, uns ${Math.max(1,Math.round(km(v.b)))} km`:''}</span></a></article>`};
/* Com data escolhida, sai quem está fechado. Quem não tem horário cadastrado fica no fim, com o aviso para confirmar */
function lojas(c,s){return LUG[c].l.filter(v=>{if(s.z!=='todas'&&v.z!==s.z||!s.g.every(g=>v.tg.includes(g))||(s.t==='dia'&&v.sn))return false;
    let ds=datas(s.q);if(s.t==='noite'){if(!abreNoite(v,''))return false;ds=ds.filter(q=>abreNoite(v,q))}return !s.q||ds.some(q=>abre(v,q))})
  .map((v,i)=>[s.de?(v.d?0:1e3)+km(v.b):v.d?v.conf?1:0:2,i,v]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2])}
const conta=(c,n)=>`${n} ${n===1?LUG[c].u:LUG[c].v}`;
/* Livrarias, restaurantes ou lojas marcados junto com outros tipos: cada um ganha o próprio bloco */
const blocoLojas=c=>{const l=lojas(c,S),m=abertos.has(c)?l:l.slice(0,6);return `<section class="bl"><div class="tx"><h2>${CATS[c]}</h2><p>${l.length?conta(c,l.length)+(S.q?' para '+quando(S.q):'')+'. Toque para ver horário, endereço e contato.':'Nada com esses filtros.'}</p></div><div class="gd">${m.map(capa).join('')}${l.length>m.length?`<button type="button" class="lk mais" data-mais="${c}">Ver mais ${l.length-m.length}</button>`:''}</div></section>`};
function complete(){
  if(!LIV.length)return;
  $('cats').innerHTML=Object.entries(CATS).map(([k,t])=>`<button type="button" class="lk" data-f="c${k}" data-cat="${k}" aria-pressed="${cat===k}">${t}</button>`).join('');
  const s={...S,g:[],t:''};let l=lojas(cat,s),t=`${conta(cat,l.length)} para emendar no passeio${S.q?', '+quando(S.q):''}${S.z==='todas'?'':', '+ZN[S.z]}.`;
  if(!l.length){l=lojas(cat,{...s,z:'todas'});t=`Nada em ${ZN[S.z]||'todo lugar'} para ${quando(S.q)}.${l.length?' Veja em outras regiões.':''}`}
  if(S.de)t='Os lugares mais próximos de você primeiro.';
  $('cmpt').textContent=t;$('loja').innerHTML=l.map(capa).join('')}

const VAL=[[null,'Qualquer valor'],[0,'Grátis'],[50,'Até R$\u00a050'],[100,'Até R$\u00a0100'],[200,'Até R$\u00a0200'],['mais','R$\u00a0200 ou mais']];
const zero=()=>({...PADRAO(),cat:soCat(V)?V.cat:[]});

/* No celular e no tablet em pé, escolher um filtro só muda o que está escrito no box: a página muda quando a pessoa toca em Ir. No computador muda na hora.
   S é o que está escolhido no box, V é a busca que a página está mostrando, e solto diz que há escolha esperando o Ir */
const CEL=matchMedia('(max-width:980px)');let V=S,solto=false;
function desenha(){if(!solto)V=S;const box=S;campos();S=V;try{respostas()}finally{S=box}}
function campos(){
  $('vq').textContent=S.q==='fds'?'Fim de semana':Mai(quando(S.q));$('co').disabled=soBate(S);$('vo').textContent=soBate(S)?ZN.arredores:S.de?'Perto de mim':(S.z==='todas'?'Todo lugar':ZN[S.z]);
  const tp=[...S.tm,...S.cat];$('vt').textContent=!tp.length?'Passeios':tp.length>1?tp.length+' tipos':CEL.matches&&CURTO[tp[0]]||CATS[tp[0]]||TIPOS[tp[0]];
  $('vi').textContent=!S.i.length?'Todas':S.i.length===1?Mai(anos(S.i[0])):S.i.length===2?S.i.map(i=>i||'bebê').join(' e ')+' anos':S.i.length+' crianças';
  $('vv').textContent=S.r===null?'Qualquer':S.r==='mais'?'R$\u00a0200 ou +':VAL.find(v=>v[0]===S.r)[1];
  const uc=umaCat(S),lj=!!uc&&!soSal;$('vn').textContent={dia:'Dia',noite:'Noite'}[S.t]||'Dia e noite';$('rl').textContent=lj?'O que tem':'Ambiente';
  $('vl').textContent=lj?(!S.g.length?'Tudo':S.g.length===1?LUG[uc].tg[S.g[0]]:S.g.length+' escolhidos'):{coberto:'Coberto',ar:'Ar livre'}[S.l]||'Todos';
  $('ci').disabled=$('cv').disabled=soCat(S)&&!soSal;$('cl').disabled=soCat(S)&&!uc&&!soSal}
function respostas(){
  const f=document.activeElement?.dataset?.f;document.body.classList.toggle('noite',S.t==='noite');
  $('salvos').innerHTML=CORA+sal.length;$('salvos').setAttribute('aria-pressed',soSal);$('salvos').setAttribute('aria-label',`Passeios salvos: ${sal.length}`);
  const tipoEv=soEvt(S)&&!soSal,so=!soSal&&S.tm.length>0&&S.tm.every(t=>EVT[t]||t==='ferias')&&!acha(S).length,nomes=junta(S.tm.map((t,i)=>i?TIPOS[t].toLowerCase():TIPOS[t])),l=soSal?PASSEIOS.filter(p=>sal.includes(p.n)):so?[]:acha(S),n=l.length,id=soSal?l:ideias(l),resto=soSal?[]:ordena(l.filter(p=>!id.includes(p))),ev=soSal?[]:eventos(S);
  const onde=S.de?', perto de você':S.z==='todas'?'':S.z==='centro'?', no Centro':S.z==='arredores'?', nos arredores':', na '+ZN[S.z],fora=S.tm.includes('bate')&&!['todas','arredores'].includes(S.z)&&!S.de?' e nos arredores':'';
  $('ideias').hidden=so;const temEv=ev.some(p=>p.ev);$('evs').classList.toggle('antes',tipoEv||temEv);$('he').textContent=tipoEv?nomes:temEv?'Eventos com data marcada':'Só nestas férias';$('hi').textContent=soSal?(n?'Seus passeios salvos':'Nada salvo ainda'):n?(tipoEv?'Lugares com '+nomes.toLowerCase()+' para ':'Boas ideias para ')+quando(S.q)+onde+fora:'Nenhum passeio para '+quando(S.q)+onde;
  const fam=filhos(S);
  $('pi').textContent=soSal?(n?'':'Toque no coração de um passeio para guardar aqui.'):!n?'':`${n===1?'1 passeio encontrado':n+' passeios encontrados'}. ${fam?`Preços para ${S.ad} adulto${S.ad>1?'s':''} e ${fam.length===1?(fam[0]?'1 criança de '+anos(fam[0]):'1 bebê'):fam.length+' crianças'}.`:'Escolha a idade para ver o preço da família.'}`;
  $('limpar').hidden=soSal||JSON.stringify(S)===JSON.stringify(zero());$('gi').innerHTML=id.map(cartao).join('');
  $('aviso').textContent=!soSal&&!so&&datas(S.q).some(q=>FERIADO.test(q.slice(5)))?'Feriado ou véspera: muitos lugares fecham ou mudam o horário. Confirme antes de sair.':'';
  const op=soSal||n>2||so?[]:[['Todos os tipos',{tm:[]}],['Todo lugar',{z:'todas'}],['Todas as idades',{i:[]}],['Qualquer dia',{q:''}],['Qualquer valor',{r:null}],['Dia ou noite',{t:''}],['Coberto ou ar livre',{l:''}]].map(([t,m])=>[t,m,acha({...S,...m}).length]).filter(o=>o[2]>n);
  $('vz').hidden=soSal||so||n>2;$('vz').innerHTML=`<h2>${n?'Quer mais opções?':'Vamos afrouxar a busca'}</h2><div>${op.map(o=>`<button class="lk" type="button" data-m='${JSON.stringify(o[1])}'>${o[0]} (${o[2]})</button>`).join('')}<button class="lk" type="button" data-limpa>Limpar filtros</button></div>`;
  $('evs').hidden=soSal||(!ev.length&&!so);$('pe').textContent=ev.length?tipoEv?'Programação com data marcada. Veja o período antes de combinar.':'Programação com data para acabar. Veja o período antes de combinar.':'Nada com esses filtros. Tente outra zona ou outra idade.';$('ge').innerHTML=ev.map(evento).join('');
  /* Com vários tipos marcados, cada passeio entra no bloco do próprio tema, se ele foi marcado, ou no primeiro marcado que combina */
  const marcados=S.tm.filter(t=>TEMAS.some(x=>x[0]===t)),bloco=p=>marcados.includes(p.tm)?p.tm:marcados.find(t=>ehTipo(p,t))||p.tm,mistura=S.cat.length>0&&!soSal&&!umaCat(S);
  if(mistura&&S.tm.length&&n)$('pi').textContent+=` Mais abaixo, ${junta(S.cat.map(c=>conta(c,lojas(c,S).length)))}.`;
  $('blocos').innerHTML=(mistura?S.cat.map(blocoLojas).join(''):'')+TEMAS.map(([t,a,b])=>{const c=resto.filter(p=>bloco(p)===t),m=abertos.has(t)?c:c.slice(0,6);return c.length?`<section class="bl"><div class="tx"><h2>${a}</h2><p>${b}</p></div><div class="gd">${m.map(cartao).join('')}${c.length>m.length?`<button type="button" class="lk mais" data-mais="${t}">Ver mais ${c.length-m.length}</button>`:''}</div></section>`:''}).join('');
  $('gi').classList.toggle('gl',soCat(S)&&!soSal);lembra();marcaH();
  $('cmp').hidden=!LIV.length||(S.cat.length>0&&!soSal);document.querySelector('main').classList.toggle('so-lojas',soCat(S)&&!soSal);
  if(soCat(S)&&!soSal){const uma=umaCat(S),quantos=x=>S.cat.reduce((t,c)=>t+lojas(c,x).length,0),n=quantos(S),semH=S.q&&S.cat.some(c=>lojas(c,S).some(v=>!v.d));
    $('ideias').hidden=false;$('hi').textContent=junta(S.cat.map((c,i)=>i?CATS[c].toLowerCase():CATS[c]))+(S.q?' para '+quando(S.q):'')+onde;$('pi').textContent=n?`${Mai(junta(S.cat.map(c=>conta(c,lojas(c,S).length))))}. Toque para ver horário, endereço e contato.${semH?' Quem não informa o horário fica no fim.':''}`:'Nada com esses filtros.';
    $('evs').hidden=true;$('blocos').innerHTML=uma?'':S.cat.map(blocoLojas).join('');$('gi').innerHTML=uma?lojas(uma,S).map(capa).join(''):'';
    const op=n>2?[]:[['Sem os outros filtros',{g:[],t:''}],['Todo lugar',{z:'todas'}],['Qualquer dia',{q:''}]].map(([t,m])=>[t,m,quantos({...S,...m})]).filter(o=>o[2]>n);
    $('vz').hidden=!op.length;$('vz').innerHTML=`<h2>${n?'Quer mais opções?':'Vamos afrouxar a busca'}</h2><div>${op.map(o=>`<button class="lk" type="button" data-m='${JSON.stringify(o[1])}'>${o[0]} (${o[2]})</button>`).join('')}</div>`}
  complete();setas();if(f&&!$('pan').open)document.querySelector(`[data-f="${f}"]`)?.focus({preventScroll:true})}
/* Setas das faixas: andam uma tela por vez, apagam no fim e somem quando tudo cabe */
function setas(){for(const g of document.querySelectorAll('.setas')){const f=$(g.dataset.fila),[a,b]=g.children,fim=f.scrollWidth-f.clientWidth;g.hidden=fim<4;a.disabled=f.scrollLeft<4;b.disabled=f.scrollLeft>fim-4}}
for(const g of document.querySelectorAll('.setas')){const f=$(g.dataset.fila);f.addEventListener('scroll',setas,{passive:true});
  [...g.children].forEach((b,k)=>b.onclick=()=>{const c=f.children[0].offsetWidth+14,n=Math.max(1,Math.floor((f.clientWidth+14)/c));f.scrollBy({left:(k?1:-1)*n*c,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})}
addEventListener('resize',setas);
const lembra=()=>{guarda('pd-familia',{i:V.i,ad:V.ad});try{sessionStorage.setItem('pd-busca',JSON.stringify({...V,de:''}))}catch{}};

/* Botão voltar do celular: o primeiro filtro abre a "lista", um passo à frente da home no histórico. Os filtros seguintes ficam nesse mesmo passo, então voltar uma vez leva à home sem filtro.
   Cada passo guarda a própria busca em history.state: {pd:'home' ou 'lista', S, soSal} */
const ENDERECO=()=>location.pathname+location.search;
const marcaH=()=>{try{history.replaceState({pd:history.state?.pd||'home',S,soSal},'')}catch{}};
function lista(u=ENDERECO()){try{
  if(history.state?.pd==='lista')return history.replaceState(history.state,'',u);
  history.replaceState({pd:'home',S:{...PADRAO(),i:S.i,ad:S.ad},soSal:false},'',ENDERECO());history.pushState({pd:'lista',S,soSal},'',u)}catch{}}
addEventListener('popstate',e=>{const h=e.state;if(!h?.pd)return;
  for(const d of document.querySelectorAll('dialog[open]'))d.close();
  S=arruma(h.S);soSal=h.soSal;solto=false;abertos.clear();desenha();
  if(h.pd==='home'){const topo=()=>scrollTo({top:0,behavior:'instant'});topo();requestAnimationFrame(topo)}});
/* A página pode voltar pronta da memória do navegador: a busca guardada volta a ser a dela */
addEventListener('pageshow',e=>{if(e.persisted)lembra()});
/* Menu e logo, na própria home: a categoria entra no passo da lista e o logo só sobe a página */
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="#"]');if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||a.origin+a.pathname!==location.origin+location.pathname)return;
  const c=a.hash.slice(1);if(c==='inicio'){e.preventDefault();scrollTo({top:0})}else if(TIPOS[c.replace(/^tipo-/,'')]||CATS[c]||c==='eventos'){e.preventDefault();lista(a.hash);rota()}});

const muda=m=>{const n=semZona({...V,...m});if(soSal||JSON.stringify(n)!==JSON.stringify(V)&&JSON.stringify(n)!==JSON.stringify(zero()))lista();S=n;solto=soSal=false;abertos.clear();desenha()};
/* Escolha feita nos painéis e no calendário */
const escolhe=m=>{if(!CEL.matches)return muda(m);S=semZona({...S,...m});solto=true;campos()},segue=()=>{if(!CEL.matches)volta()};
CEL.addEventListener('change',()=>{if(!CEL.matches&&solto){solto=soSal=false;abertos.clear();desenha()}else campos()});
/* Ir vale mesmo sem mexer em nada. Ele abre o passo "lista", então a setinha de voltar leva ao alto da home */
$('ir').onclick=()=>{lista();solto=soSal=false;abertos.clear();desenha();volta(true)};

/* Perto de mim: a posição vem do aparelho, com permissão, e não sai dele */
function perto(ja){if(!navigator.geolocation){avisoGeo='Este navegador não informa onde você está. Escolha uma zona.';return pinta()}
  avisoGeo='Procurando onde você está…';pinta();
  navigator.geolocation.getCurrentPosition(p=>{avisoGeo='';aqui=[p.coords.latitude,p.coords.longitude];(ja?muda:escolhe)({de:'aqui',z:'todas'});if($('pan').open&&aberta==='onde')$('pan').close();ja?volta():segue()},
    e=>{avisoGeo=e.code===1?'Para usar, permita a localização neste navegador. Ou escolha uma zona.':'Não deu para saber onde você está. Escolha uma zona.';if($('pan').open&&aberta==='onde')pinta()},{timeout:12000,maximumAge:600000})}
/* Painel das perguntas */
const bt=(m,t,on,f)=>`<button type="button" class="lk" data-f="${f}" data-p='${JSON.stringify(m)}' aria-pressed="${on}">${t}</button>`;
/* Um tipo só vira opção quando tem pelo menos três passeios ou eventos que ainda não terminaram */
const temTipo=t=>PASSEIOS.filter(p=>ehTipo(p,t)&&!(p.ate&&p.ate<mais(0))).length>2;
/* Na lista do Tipo, os nomes vão em ordem alfabética */
const abc=l=>l.sort((a,b)=>a[1].localeCompare(b[1],'pt-BR'));
const PAN={
tipo:()=>{const op=(k,l)=>`<div class="opc">${abc(l).map(([v,t])=>`<button type="button" class="lk" data-f="k${v}" data-${k==='cat'?'ct':k}="${v}" aria-pressed="${S[k].includes(v)}">${t}</button>`).join('')}</div>`;
  return `<h2>O que vocês procuram?</h2><h3>Passeios <small>marque quantos quiser</small></h3>${op('tm',Object.entries(TIPOS).filter(([v])=>S.tm.includes(v)||temTipo(v)))}${Object.keys(CATS).length?'<h3>Outros lugares</h3>'+op('cat',Object.entries(CATS)):''}<div class="cr"><button type="button" class="lk" data-p='{"tm":[],"cat":[],"g":[]}'>Limpar</button><button type="button" class="ok" data-fecha></button></div>`},
quando:()=>`<h2>Quando vocês vão?</h2><div class="opc">${[[mais(0),'Hoje'],[mais(1),'Amanhã'],['fds','Fim de semana'],['','Qualquer dia']].map(([q,t])=>bt({q},t,S.q===q,'q'+t)).join('')}<button type="button" class="lk" data-cal>${CAL}Escolher data</button></div>`,
onde:()=>`<h2>Onde procurar?</h2><div class="opc"><button type="button" class="lk" data-perto data-f="perto" aria-pressed="${!!S.de}">${PINO}Perto de mim</button>${bt({z:'todas',de:''},'Todo lugar',S.z==='todas'&&!S.de,'zt')}${Object.entries(ZN).map(([z,t])=>bt({z,de:''},t,S.z===z,'z'+z)).join('')}</div><p class="geo" role="status">${avisoGeo}</p>`,
idade:()=>`<h2>Quantos anos eles têm?</h2><p>Toque na idade de cada criança.</p><div class="id">${Array.from({length:15},(_,i)=>`<button type="button" class="lk" data-f="i${i}" data-i="${i}" aria-label="${anos(i)}" aria-pressed="${S.i.includes(i)}">${i||'Bebê'}</button>`).join('')}</div><h3>Adultos</h3><div class="opc">${[1,2,3,4].map(a=>`<button type="button" class="lk" data-f="d${a}" data-ad="${a}" aria-pressed="${S.ad===a}">${a}</button>`).join('')}</div><div class="cr"><button type="button" class="lk" data-i="x">Todas as idades</button><button type="button" class="ok" data-fecha></button></div>`,
valor:()=>`<h2>Quanto querem gastar?</h2><p>${filhos(S)?`Valor total para ${S.ad} adulto${S.ad>1?'s':''} e ${S.i.length} criança${S.i.length>1?'s':''}.`:`Valor para ${S.ad} adulto${S.ad>1?'s':''} e 1 criança. Escolha a idade para calcular o da sua família.`}</p><div class="opc">${VAL.map(([v,t])=>bt({r:v},t,S.r===v,'r'+v)).join('')}</div>`,
periodo:()=>`<h2>De dia ou à noite?</h2><div class="opc">${[['','Dia e noite'],['dia','Dia'],['noite','Noite, depois das 19h']].map(([v,t])=>bt({t:v},t,S.t===v,'t'+v)).join('')}</div>`,
ambiente:()=>umaCat(S)?`<h2>O que não pode faltar?</h2><div class="opc">${Object.entries(LUG[umaCat(S)].tg).filter(([g])=>LUG[umaCat(S)].l.some(v=>v.tg.includes(g))).map(([g,t])=>`<button type="button" class="lk" data-f="g${g}" data-g="${g}" aria-pressed="${S.g.includes(g)}">${t}</button>`).join('')}</div><div class="cr"><button type="button" class="lk" data-p='{"g":[]}'>Limpar</button><button type="button" class="ok" data-fecha></button></div>`:`<h2>Coberto ou ao ar livre?</h2><div class="opc">${[['','Todos'],['coberto','Coberto'],['ar','Ar livre']].map(([v,t])=>bt({l:v},t,S.l===v,'l'+v)).join('')}</div>`};
const CAMPO={tipo:'ct0',quando:'cq',onde:'co',idade:'ci',valor:'cv',periodo:'cn',ambiente:'cl'};
function pinta(){const f=document.activeElement?.dataset?.f;$('pan').innerHTML=PAN[aberta]();if(aberta==='tipo')for(const o of $('pan').querySelectorAll('.opc'))for(const c of[2,3])o.style.setProperty('--l'+c,Math.ceil(o.children.length/c));$('pan').setAttribute('aria-label',$('pan').querySelector('h2').textContent);const o=$('pan').querySelector('.ok'),n=acha(S).length+(S.tm.some(t=>EVT[t]||t==='ferias')?eventos(S).length:0);if(o&&CEL.matches){o.innerHTML='Ir'+SETA;o.setAttribute('aria-label','Ir para os resultados')}else if(o)o.textContent=umaCat(S)?'Ver '+conta(umaCat(S),lojas(umaCat(S),S).length):S.cat.length?'Ver resultados':n===1?'Ver 1 passeio':`Ver ${n} passeios`;if(f)$('pan').querySelector(`[data-f="${f}"]`)?.focus()}
/* No celular as opções abrem num menu pequeno, logo abaixo do filtro. Se faltar espaço embaixo, a página sobe o necessário, sem prender a faixa no alto; se ainda faltar, o menu rola por dentro */
/* Põe o menu embaixo do campo, com altura até o fim da tela */
function cola(c,b){const r=b.getBoundingClientRect(),L=document.documentElement.clientWidth,y=Math.max(12,r.bottom+6);
  c.style.top=y+'px';c.style.maxHeight=Math.max(120,innerHeight-y-10)+'px';c.style.left=Math.max(12,Math.min(r.left,L-c.offsetWidth-12))+'px'}
function ancora(c,b){c.style.maxHeight='';const falta=b.getBoundingClientRect().bottom+6+c.offsetHeight+10-innerHeight,sobe=Math.min(falta,$('bar').getBoundingClientRect().top-24);
  if(sobe>0)scrollBy({top:sobe,behavior:'instant'});cola(c,b)}
/* Com o menu aberto a página não rola (home.css), e arrastar o dedo não fecha nada. Se a tela mudar de tamanho ou a página andar, o menu acompanha o campo */
const acompanha=()=>{if(!CEL.matches)return;if($('pan').open)cola($('pan'),$(CAMPO[aberta]));if($('cal').open)cola($('cal'),$(CAMPO.quando))};
addEventListener('scroll',acompanha,{passive:true});addEventListener('resize',acompanha);
/* Com um menu aberto, tocar em outro filtro já troca de menu, e tocar em Ir já vale */
function fora(c,e){const r=c.getBoundingClientRect(),em=x=>e.clientX>=x.left&&e.clientX<=x.right&&e.clientY>=x.top&&e.clientY<=x.bottom;if(em(r))return;
  const era=c===$('cal')?'quando':aberta;c.close();if(!CEL.matches)return;if(em($('ir').getBoundingClientRect()))return $('ir').click();
  const k=Object.keys(CAMPO).find(k=>!$(CAMPO[k]).disabled&&em($(CAMPO[k]).getBoundingClientRect()));if(k&&k!==era)painel(k)}
const posiciona=(c,b)=>{if(CEL.matches)return ancora(c,b);c.style.maxHeight='';const falta=b.getBoundingClientRect().bottom+24+c.offsetHeight-innerHeight;if(falta>0)scrollBy({top:Math.min(falta,$('bar').getBoundingClientRect().top-8),behavior:'instant'});const r=b.getBoundingClientRect(),L=document.documentElement.clientWidth;c.style.top=Math.max(12,Math.min(r.bottom+12,innerHeight-c.offsetHeight-12))+'px';c.style.left=Math.max(12,Math.min(r.left,L-c.offsetWidth-12))+'px'};
function painel(k){aberta=k;avisoGeo='';$('pan').dataset.k=k+(k==='ambiente'&&umaCat(S)?'-lugar':'');pinta();$('pan').classList.toggle('lg2',k==='ambiente'&&!!umaCat(S)||k==='tipo');$('pan').classList.toggle('tipo',k==='tipo');if(!$('pan').open)$('pan').showModal();for(const c of Object.values(CAMPO))$(c).setAttribute('aria-expanded',CAMPO[k]===c);posiciona($('pan'),$(CAMPO[k]));($('pan').querySelector('[aria-pressed=true]')||$('pan').querySelector('button')).focus()}
$('pan').addEventListener('close',()=>{for(const c of Object.values(CAMPO))$(c).setAttribute('aria-expanded',false)});
const volta=ja=>{const r=$('ideias').hidden||soEvt(S)?$('evs'):$('ideias');if(ja===true||r.getBoundingClientRect().top<60)r.scrollIntoView()};
for(const k of Object.keys(CAMPO))$(CAMPO[k]).onclick=()=>painel(k);
$('pan').onclick=e=>{const b=e.target.closest('button');if(!b){if(e.target===$('pan'))fora($('pan'),e);return}
  const d=b.dataset;
  if('cal'in d){$('pan').close();abreCal()}else if('perto'in d)perto();else if('fecha'in d){$('pan').close();/* No celular é o mesmo Ir do box */if(CEL.matches)$('ir').click();else segue()}
  else if(d.i){escolhe({i:d.i==='x'?[]:S.i.includes(+d.i)?S.i.filter(i=>i!==+d.i):[...S.i,+d.i].sort((a,b)=>a-b)});pinta()}
  else if(d.g){escolhe({g:S.g.includes(d.g)?S.g.filter(g=>g!==d.g):[...S.g,d.g]});pinta()}
  else if(d.tm||d.ct){const k=d.tm?'tm':'cat',v=d.tm||d.ct;escolhe({[k]:S[k].includes(v)?S[k].filter(x=>x!==v):[...S[k],v],g:[]});pinta()}
  else if(d.ad){escolhe({ad:+d.ad});pinta()}
  else if(d.p){escolhe(JSON.parse(d.p));if('g'in JSON.parse(d.p))pinta();else{$('pan').close();segue()}}};

document.addEventListener('click',e=>{const a=e.target.closest('[data-sal],[data-m],[data-limpa],[data-mais],[data-cat]');if(!a)return;const d=a.dataset;
  if(d.m)muda(JSON.parse(d.m));else if('limpa'in d)muda(zero());
  else if(d.mais){const k=a.parentElement.querySelectorAll('.cd').length;abertos.add(d.mais);const s=[...document.querySelectorAll('.bl')].indexOf(a.closest('.bl'));desenha();document.querySelectorAll('.bl')[s].querySelectorAll('.ab')[k]?.focus({preventScroll:true})}
  else if(d.cat){cat=d.cat;desenha()}
  else{sal=sal.includes(d.sal)?sal.filter(n=>n!==d.sal):[...sal,d.sal];guarda('cp-salvos',sal);if(soSal)desenha();else{a.setAttribute('aria-pressed',sal.includes(d.sal));$('salvos').innerHTML=CORA+sal.length}}});
$('limpar').onclick=()=>muda(zero());$('salvos').onclick=()=>{if(!soSal)lista();soSal=!soSal;desenha();if(soSal)$('ideias').scrollIntoView()};

$('slides').innerHTML=DEST.map(([n,t],k)=>{const p=PASSEIOS.find(x=>x.n===n);return `<div class="sl"><img src="img/${FOTOS['hero-'+p.im]?.arq||'hero-'+p.im+'.jpg'}" alt="" ${k?'loading="lazy"':''}><a href="${url(p.im)}"><p class="lugar-sl">${esc(n)}</p><h2>${t}</h2><p class="fr">${esc(p.x)}</p><span class="vj">Ver o passeio ${SETA}</span></a></div>`}).join('');
const cab=document.querySelector('.topo header');
/* Depois do último vem uma cópia do primeiro, para a volta ao começo andar para a frente */
const sl=$('slides'),ND=DEST.length,onde=()=>Math.round(sl.scrollLeft/sl.clientWidth),marca=()=>$('pos').textContent=`${cur+1} de ${ND}`;
if(ND>1){const c=sl.children[0].cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelector('a').tabIndex=-1;sl.append(c)}
const recua=()=>{if(onde()>=ND)sl.scrollTo({left:0,behavior:'instant'})};
const vai=k=>{recua();cur=(k+ND)%ND;sl.scrollTo({left:(k===ND&&ND>1?ND:cur)*sl.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});marca()};
$('ant').onclick=()=>vai(cur-1);$('seg').onclick=()=>vai(cur+1);marca();
sl.addEventListener('scrollend',()=>{recua();cur=onde()%ND;marca()});
/* Com a tela parada por 5 segundos, passa para o próximo. Qualquer toque, rolagem, tecla ou movimento do mouse recomeça a contagem.
   Não passa com a aba escondida, com uma janela aberta, com o destaque fora da tela ou com o teclado dentro dele. */
let relogio;const espera=()=>{clearTimeout(relogio);if(ND>1&&!document.hidden)relogio=setTimeout(()=>{
  if(!document.querySelector('dialog[open]')&&sl.getBoundingClientRect().bottom>innerHeight*.3&&!sl.matches(':focus-visible,:has(:focus-visible)'))vai(onde()%ND+1);espera()},5000);
  const m=sl.children[onde()+1]?.querySelector('img');if(m&&document.readyState==='complete')m.loading='eager'};
for(const e of ['pointerdown','pointermove','touchmove','wheel','keydown','scroll','load'])addEventListener(e,espera,{passive:true});
document.addEventListener('visibilitychange',espera);espera();
$('slides').addEventListener('keydown',e=>{if(e.target===$('slides')&&/Arrow(Left|Right)/.test(e.key)){e.preventDefault();vai(cur+(e.key==='ArrowRight'?1:-1))}});
/* No celular a faixa presa vira uma linha só, que anda para o lado. A margem guarda a altura que sobrou, para a página não pular */
const grud=()=>{const b=$('bar'),f=b.getBoundingClientRect().top<=9;if(f===b.classList.contains('fixo'))return;const a=b.offsetHeight;if(f){b.classList.add('fixo');b.style.marginBottom=a-b.offsetHeight+'px'}else{b.classList.remove('fixo');b.style.marginBottom='';$('cps').scrollLeft=0}};addEventListener('scroll',grud,{passive:true});addEventListener('resize',()=>{$('bar').classList.remove('fixo');$('bar').style.marginBottom='';grud()});grud();
let foco='';
function calendario(){const h=mais(0),fim=mais(365),d=dt(foco),a=d.getFullYear(),m=d.getMonth(),n=new Date(a,m+1,0).getDate();
  $('cm').textContent=d.toLocaleDateString('pt-BR',{month:'long'})+' '+a;$('ca').disabled=iso(new Date(a,m,1))<=h;$('cp').disabled=iso(new Date(a,m,n))>=fim;
  $('cg').innerHTML=Array.from({length:n},(_,k)=>{const x=new Date(a,m,k+1),q=iso(x);return `<button type="button" data-q="${q}" tabindex="${q===foco?0:-1}" aria-pressed="${q===S.q}" aria-label="${x.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})}"${q===h?' aria-current="date"':''}${q<h||q>fim?' disabled':''}${k?'':` style="grid-column:${x.getDay()+1}"`}>${k+1}</button>`}).join('')}
const limita=d=>{const q=iso(d);return q<mais(0)?mais(0):q>mais(365)?mais(365):q},focaDia=()=>$('cg').querySelector('[tabindex="0"]').focus();
const pulaMes=(q,n)=>{const d=dt(q),u=new Date(d.getFullYear(),d.getMonth()+n+1,0);u.setDate(Math.min(u.getDate(),d.getDate()));return limita(u)};
const posCal=()=>{const b=$('cq').getBoundingClientRect(),c=$('cal'),L=document.documentElement.clientWidth;c.style.top=Math.max(12,Math.min(b.bottom+12,innerHeight-c.offsetHeight-12))+'px';c.style.left=Math.max(12,Math.min(b.left,L-c.offsetWidth-12))+'px'};
const abreCal=()=>{foco=/^2/.test(S.q)&&S.q>=mais(0)?limita(dt(S.q)):mais(0);calendario();$('cal').showModal();posiciona($('cal'),$('cq'));focaDia()};
addEventListener('resize',()=>{if($('cal').open&&!CEL.matches)posCal()});
$('ca').onclick=()=>{foco=pulaMes(foco,-1);calendario();if($('ca').disabled)focaDia()};$('cp').onclick=()=>{foco=pulaMes(foco,1);calendario();if($('cp').disabled)focaDia()};
$('cg').onclick=e=>{const b=e.target.closest('[data-q]');if(b){$('cal').close();escolhe({q:b.dataset.q});segue()}};
$('cg').onkeydown=e=>{const n={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key],p={PageUp:-1,PageDown:1}[e.key];if(!n&&!p)return;e.preventDefault();if(n){const d=dt(foco);d.setDate(d.getDate()+n);foco=limita(d)}else foco=pulaMes(foco,p);calendario();focaDia()};
$('cq0').onclick=()=>{$('cal').close();escolhe({q:''});segue()};$('cf').onclick=()=>$('cal').close();
$('cal').onclick=e=>{if(e.target===$('cal'))fora($('cal'),e)};
{const p=sugestao();if(p){$('sugestao').href=url(p.im);$('sugestao').setAttribute('aria-label','Sugestão do dia: '+p.n)}}
$('total').textContent=PASSEIOS.length;$('notafoto').textContent=NOTA_FOTOS;
const licenca=l=>String(l||'').replace(/^CC (BY(?:-SA)?) (\d\.\d)/,(t,k,v)=>`<a href="https://creativecommons.org/licenses/${k.toLowerCase()}/${v}/">${t}</a>`);
$('cred').innerHTML=[...new Map(Object.values(FOTOS).filter(f=>f.url).map(f=>[f.url,f])).values()].map(f=>`<li><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.titulo)}</a>, ${esc(f.autor)}, ${licenca(esc(f.lic))}</li>`).join('');
// O contorno azul de foco aparece só para quem usa o teclado
addEventListener('pointerdown',()=>document.documentElement.classList.add('toque'),true);addEventListener('keydown',e=>/^(Tab|Arrow|Enter|Esc| )/.test(e.key)&&document.documentElement.classList.remove('toque'),true);
/* Divulgue seu evento: o botão abre o formulário de sobre/#divulgar. Aqui fica só o e-mail, para quem preferir escrever */
{const m=AVALIACOES_CONFIG.contato;$('divulgue').hidden=!m;
document.querySelector('[data-email]').textContent=m;
$('copia').onclick=e=>navigator.clipboard.writeText(m).then(()=>{e.target.textContent='Copiado'},()=>getSelection().selectAllChildren(document.querySelector('[data-email]')))}
/* Vem do caminho no alto da página do passeio: #zona-idade-valor, por exemplo #sul-7-livre. Só a zona e o valor contam: a idade é a que a pessoa já escolheu */
/* Do menu: #tipo-ar abre um tipo de passeio e #eventos vai para a faixa de eventos */
function rota(){solto=false;const c=location.hash.slice(1),tm=c.startsWith('tipo-')?c.slice(5):'';
  if(TIPOS[tm]||c==='eventos'){S={...PADRAO(),i:S.i,ad:S.ad,q:'',tm:tm?[tm]:[]};soSal=false;desenha();const e=$('evs');(!e.hidden&&(c==='eventos'||$('ideias').hidden||EVT[tm])?e:$('ideias')).scrollIntoView();return true}
  /* Da barra das páginas internas (barra.js): #busca mostra a busca que já veio em pd-busca, #salvos abre os favoritos e #perto pede a localização. O endereço é limpo para não repetir ao recarregar */
  if(c==='busca'||c==='salvos'||c==='perto'){history.replaceState(null,'',location.pathname+location.search);soSal=c==='salvos';desenha();if(c==='perto'){if(soBate(S))S={...S,tm:[]};painel('onde');perto(true)}else volta(true);return true}
  if(CATS[c]){S={...PADRAO(),i:S.i,ad:S.ad,q:'',cat:[c]};soSal=false;desenha();$('ideias').scrollIntoView();return true}
  const m=location.hash.match(/^#(todas|norte|sul|leste|oeste|centro|arredores)-(\d+)-(\d+|livre)$/);if(!m)return false;
  S={...PADRAO(),q:'',z:m[1],i:S.i,ad:S.ad,r:m[3]==='livre'?null:+m[3]};soSal=false;desenha();$('ideias').scrollIntoView();return true}
addEventListener('hashchange',rota);document.addEventListener('avaliacoes',desenha);
sal=pega('cp-salvos')||[];
/* Recarregar a página começa uma busca nova, sem filtro nenhum, nem o que vem no endereço. Voltar de um passeio mantém a busca. barra.js faz o mesmo nas páginas internas */
/* Dar Enter no endereço conta como recarregar: o navegador diz "navigate", mas sem página do site como origem */
{const tn=performance.getEntriesByType('navigation')[0]?.type,re=tn==='reload';
  try{if(re||(tn==='navigate'&&!document.referrer.startsWith(location.origin+'/')&&sessionStorage.getItem('pd-busca'))){sessionStorage.removeItem('pd-busca');localStorage.removeItem('pd-familia')}}catch{}
  const h=location.hash.slice(1);if(re&&(/^(tipo-|eventos$)|-\d+-/.test(h)||CATS[h]))history.replaceState(null,'',location.pathname+location.search)}
{const f=pega('pd-familia');if(Array.isArray(f?.i))S={...S,i:f.i.filter(i=>i>=0&&i<15),ad:f.ad||1};
let b=null;try{b=JSON.parse(sessionStorage.getItem('pd-busca'))}catch{}
if(b&&Array.isArray(b.i)){S={...S,...arruma(b),de:''};if(/^2/.test(S.q)&&S.q<mais(0))S.q=BASE()}
/* Voltou de outra página: vale a busca que estava neste passo do histórico, e não a última feita no site */
const h=history.state;if(h?.pd&&performance.getEntriesByType('navigation')[0]?.type==='back_forward'){S={...PADRAO(),...arruma(h.S),de:''};soSal=!!h.soSal;if(/^2/.test(S.q)&&S.q<mais(0))S.q=BASE()}}
if(!rota())desenha();
{const e=eventos(PADRAO())[0];if(e)try{localStorage.setItem('cp-evento',e.im)}catch{}}
}
