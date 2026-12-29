// Avaliações dos passeios: estrelas, opinião, nome, @ do Instagram e e-mail (que nunca volta do banco para o site).
// Cada avaliação é ligada ao passeio pelo nome. Se ele mudar de nome no painel, av em passeios.js guarda o nome que está no banco.
{
const C=AVALIACOES_CONFIG,demo=!!C.demo,ligado=demo||(location.protocol==='https:'&&!!(C.url&&C.chave&&C.contato));
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let D=demo?C.demo:{medias:{},opinioes:[]};
const chama=async(f,corpo)=>{const r=await fetch(`${C.url}/rest/v1/rpc/${f}`,{method:'POST',headers:{apikey:C.chave,'Content-Type':'application/json'},body:JSON.stringify(corpo),signal:AbortSignal.timeout(15000)});
  const t=await r.text();if(!r.ok)throw new Error(t);return t?JSON.parse(t):null};
const EST='<path d="M12 2.800l2.800 5.900 6.400.8-4.700 4.500 1.200 6.400L12 17.300l-5.700 3.100 1.200-6.400L2.800 9.500l6.400-.8z"/>';
const nota=v=>Number(v).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
const estrelas=n=>`<span class="es" role="img" aria-label="${n} de 5 estrelas">${[1,2,3,4,5].map(k=>`<svg class="i${k<=n?' ch':''}" viewBox="0 0 24 24" aria-hidden="true">${EST}</svg>`).join('')}</span>`;
const opiniao=(o,onde)=>`<li class="op">${estrelas(o.nota)}<p>${esc(o.opiniao)}</p><small><b>${esc(o.nome)}</b>${o.instagram?` <a href="https://www.instagram.com/${encodeURIComponent(o.instagram)}/" rel="nofollow ugc noopener" target="_blank">@${esc(o.instagram)}</a>`:''}${onde?`<button type="button" data-ver="${esc(atual(o.passeio))}">${esc(atual(o.passeio))}</button>`:''}</small></li>`;

const chave=n=>PASSEIOS.find(p=>p.n===n)?.av||n,atual=c=>PASSEIOS.find(p=>(p.av||p.n)===c)?.n;
window.AV={
  selo(n){const m=D.medias[chave(n)];return ligado&&m?`<span><svg class="i ch" viewBox="0 0 24 24" aria-hidden="true">${EST}</svg>${nota(m.media)} (${m.total})</span>`:''},
  detalhe(n){if(!ligado)return'';const c=chave(n),m=D.medias[c],l=D.opinioes.filter(o=>o.passeio===c).slice(0,20);
    return `<section class="avd"><h3>Avaliações</h3><p>${m?`Nota ${nota(m.media)}, com ${m.total} ${m.total===1?'avaliação':'avaliações'}.`:'Ninguém avaliou ainda. Conte como foi a sua visita.'}</p>${l.length?`<ul>${l.map(o=>opiniao(o)).join('')}</ul>`:''}<button class="lk" type="button" data-avaliar="${esc(n)}">Avaliar este passeio</button></section>`}
};

if(ligado){
  $('avaliar').hidden=false;
  const lista=()=>{const l=D.opinioes.filter(o=>atual(o.passeio)).slice(0,6);$('opinioes').hidden=!l.length;$('oplista').innerHTML=l.map(o=>opiniao(o,true)).join('')};
  document.body.insertAdjacentHTML('beforeend',`<dialog id="dav" aria-labelledby="avt"><button class="ro" id="avx" type="button" aria-label="Fechar"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="dt">
<form id="avf"><h2 id="avt">Como foi o passeio?</h2>${demo?"<p>Prévia: nada do que você escrever é enviado ou guardado.</p>":""}
<label class="ca">Lugar ou evento<select name="passeio" required><option value="">Escolha qual</option>${PASSEIOS.map(p=>p.n).sort((a,b)=>a.localeCompare(b,'pt-BR')).map(n=>`<option>${esc(n)}</option>`).join('')}</select></label>
<fieldset class="ca"><legend>Sua nota</legend><div class="nt">${[1,2,3,4,5].map(k=>`<label><input type="radio" name="nota" value="${k}" required aria-label="${k} ${k===1?'estrela':'estrelas'}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true">${EST}</svg></label>`).join('')}</div></fieldset>
<label class="ca">Sua opinião<textarea name="opiniao" rows="4" required minlength="3" maxlength="600" placeholder="O que as crianças mais gostaram?"></textarea></label>
<label class="ca">Seu nome<input name="nome" required minlength="2" maxlength="60" autocomplete="name"></label>
<label class="ca">Seu Instagram (opcional)<input name="instagram" maxlength="60" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="@seuperfil"></label>
<label class="ca">Seu e-mail<input name="email" type="email" required maxlength="160" autocomplete="email" aria-describedby="avh"><small id="avh">Não aparece no site.</small></label>
<label class="mel" aria-hidden="true">Deixe em branco<input name="site" tabindex="-1" autocomplete="off"></label>
<label class="ck"><input type="checkbox" name="novidades"><span>Quero receber dicas de passeios por e-mail</span></label>
<details><summary>Como usamos seus dados</summary><p>Seu nome, seu @ e sua opinião aparecem no site. Um filtro automático segura palavrões, ofensas, links e telefones para a gente revisar antes. O e-mail fica guardado em um banco fechado e serve para falar com você sobre a avaliação. Só mandamos dicas de passeios se você marcar a opção acima, e dá para cancelar quando quiser. Para ver, corrigir ou apagar seus dados, ${C.contato?`escreva para <a href="mailto:${esc(C.contato)}">${esc(C.contato)}</a>`:'fale com a gente'}.</p></details>
<p id="ave" role="alert"></p><button class="ok">Enviar avaliação</button></form>
<div id="avo" hidden><h2 tabindex="-1">Obrigado por contar!</h2><p>Sua avaliação foi enviada. Se ela não aparecer no site agora, é porque vai passar por uma revisão antes.</p><button class="ok" type="button">Fechar</button></div></div></dialog>`);
  const atualiza=()=>chama('listar_avaliacoes',{}).then(r=>{D=r;lista();document.dispatchEvent(new Event('avaliacoes'));const v=$('dlg');if(v.open&&v.querySelector('.avd'))v.querySelector('.avd').outerHTML=AV.detalhe(v.querySelector('[data-avaliar]').dataset.avaliar)}).catch(()=>{});
  const d=$('dav'),f=$('avf');let enviando=false;
  const abre=n=>{if(!$('avo').hidden)f.reset();f.hidden=false;$('avo').hidden=true;$('ave').textContent='';if(n)f.passeio.value=n;d.showModal();d.scrollTop=0};
  $('avx').onclick=()=>d.close();$('avo').querySelector('button').onclick=()=>d.close();
  // Só o X fecha: um toque fora não apaga o que a pessoa já escreveu.
  document.addEventListener('click',e=>{const b=e.target.closest('[data-avaliar]');if(b)abre(b.dataset.avaliar)});
  f.instagram.oninput=()=>f.instagram.setCustomValidity('');
  f.addEventListener('submit',async e=>{e.preventDefault();if(enviando)return;
    const v=Object.fromEntries(new FormData(f)),ig=v.instagram.trim().replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i,'').replace(/^@/,'').replace(/[/?].*$/,'').toLowerCase();
    if(ig&&!/^[a-z0-9._]{1,30}$/.test(ig)){f.instagram.setCustomValidity('Escreva só o seu @, por exemplo @seuperfil');f.instagram.reportValidity();return}
    for(const k of['nome','opiniao'])if(v[k].trim().length<(k==='nome'?2:3)){$('ave').textContent=k==='nome'?'Escreva seu nome.':'Escreva sua opinião.';f[k].focus();return}
    const b=f.querySelector('.ok');enviando=true;b.disabled=true;b.textContent='Enviando';$('ave').textContent='';
    try{if(!demo&&!v.site)await chama('enviar_avaliacao',{p_passeio:chave(v.passeio),p_nota:+v.nota,p_nome:v.nome.trim(),p_email:v.email.trim(),p_opiniao:v.opiniao.trim(),p_instagram:ig||null,p_novidades:!!v.novidades});
      if(!demo)atualiza();f.hidden=true;$('avo').hidden=false;$('avo').querySelector('h2').focus();d.scrollTop=0}
    catch(x){$('ave').textContent=/limite_de_envios/.test(x.message)?'Recebemos muitas avaliações agora. Tente de novo mais tarde.':'Não deu para enviar. Confira a internet e tente de novo. O que você escreveu continua aqui.'}
    enviando=false;b.disabled=false;b.textContent='Enviar avaliação'});
  lista();
  if(!demo)atualiza();
}
}
