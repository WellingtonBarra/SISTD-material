const $=id=>document.getElementById(id), all=(q,r=document)=>[...r.querySelectorAll(q)];
let current=0,timer,modalExit=null;
const slide=$('slide');

function show(i,historyMode='push'){
 clearTimeout(timer);
 modalExit=null;
 $('controles').inert=false;
 current=Math.max(0,Math.min(slides.length-1,i));
 const s=slides[current];
 const cover=current===0;
 slide.className=cover?'cover':'';
 document.body.classList.toggle('cover-active',cover);
 $('palco').classList.toggle('cover-stage',cover);
 slide.innerHTML=cover?s.html:`<h1 class="title">${s.t}</h1><p class="lead">${s.lead}</p><div class="slide-content">${s.html}</div>`;
 $('contagem').textContent=`${String(current+1).padStart(2,'0')} / ${slides.length}`;
 $('anterior').disabled=current===0;
 $('proximo').disabled=current===slides.length-1;
 $('progresso').firstElementChild.style.width=`${(current+1)/slides.length*100}%`;
 $('progresso').setAttribute('aria-valuenow',Math.round((current+1)/slides.length*100));
 $('anuncio').textContent=`Slide ${current+1}: ${s.t}`;
 $('fala').textContent=s.notes;
 document.title=`${s.t} | SISTID`;
 all('#lista button').forEach((b,j)=>b.setAttribute('aria-current',String(j===current)));
 if(historyMode!=='none')history[historyMode==='replace'?'replaceState':'pushState'](null,'',`#slide-${current+1}`);
 $('palco').scrollTop=0;
 wire();
}

function bind(id,event,fn){
 const e=$(id);
 if(e)e.addEventListener(event,fn);
}

function wire(){
 const tone=()=>{
  const c=$('toneColor').value,v=+$('toneRange').value;
  const rgb=[1,3,5].map(k=>{
   const n=parseInt(c.slice(k,k+2),16);
   return Math.round(n+(v>=0?255-n:n)*v/100).toString(16).padStart(2,'0');
  });
  const h='#'+rgb.join('').toUpperCase();
  $('toneSample').style.background=h;
  $('toneHex').textContent=h;
  $('toneVal').textContent=v+'%';
 };
 bind('toneRange','input',tone);
 bind('toneColor','change',tone);

 all('[data-layout]').forEach(b=>b.onclick=()=>{
  const mobile=b.dataset.layout==='mobile';
  const target=$(b.dataset.layoutTarget||'layoutDemo');
  if(!target)return;
  target.classList.toggle('mobile',mobile);
  target.classList.remove('open');
  all(`[data-layout-target="${target.id}"]`).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  const head=target.querySelector('.mini-head');
  const side=target.querySelector('.mini-side');
  head?.querySelector('[data-mini-open]')?.remove();
  side?.querySelector('[data-mini-close]')?.remove();
  if(mobile&&head&&side){
   const open=document.createElement('button');
   open.dataset.miniOpen='1';
   open.type='button';
   open.setAttribute('aria-label','Abrir menu lateral');
   open.innerHTML='<span class="ms" aria-hidden="true">menu</span>';
   open.onclick=()=>target.classList.toggle('open');
   head.prepend(open);
   const close=document.createElement('button');
   close.dataset.miniClose='1';
   close.type='button';
   close.textContent='Fechar menu';
   close.onclick=()=>{target.classList.remove('open');open.focus()};
   side.prepend(close);
  }
 });

 all('[data-region]').forEach(b=>b.onclick=()=>{
  const region=b.dataset.region;
  const preview=$('layoutDemo');
  if(!preview)return;
  all('[data-region]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  all('[data-detail]').forEach(x=>x.hidden=x.dataset.detail!==region);
  preview.dataset.activeRegion=region;
  all('[data-region-target]',preview).forEach(x=>x.classList.toggle('region-active',x.dataset.regionTarget===region));
  if(region==='menu'&&preview.classList.contains('mobile'))preview.classList.add('open');
 });

 all('[data-menu]').forEach(b=>b.onclick=()=>{
  const group=b.dataset.menu;
  all('[data-menu]').forEach(x=>{
   const active=x===b;
   x.classList.toggle('chosen',active);
   x.setAttribute('aria-pressed',String(active));
  });
  const sub=$('subMenu');
  if(sub)sub.hidden=group!=='1'||!sub.hidden;
 });

 bind('headNotify','click',()=>{
  const f=$('headFeedback');
  if(f){f.hidden=false;f.textContent='Notificações · Nenhuma nova mensagem (exemplo).'}
 });
 bind('headOptions','click',()=>{
  const f=$('headFeedback');
  if(f){f.hidden=false;f.textContent='Opções do perfil · Exemplo de região de ações.'}
 });

 bind('hierToggle','click',()=>{
  const s=$('hierSample');
  if(!s)return;
  const flat=s.classList.toggle('flat');
  all('h2,strong,h3,p',s).forEach((e,i)=>{
   e.style.fontSize=flat?'18px':[32,36,17,14][i]+'px';
   e.style.fontWeight=flat?'500':i===0?'600':'500';
   e.style.color=flat?'#1E1E1E':i<2?'#A0191E':'#1E1E1E';
  });
  $('hierToggle').textContent=flat?'Restaurar hierarquia':'Alternar hierarquia';
 });

 const gap=()=>{
  const out=$('gapOut'),inside=$('gapIn'),demo=$('gapDemo');
  if(!out||!inside||!demo)return;
  demo.style.gap=out.value+'px';
  all('[data-gapgroup]').forEach(e=>e.style.gap=inside.value+'px');
  $('gapInVal').textContent=inside.value+' px';
  $('gapOutVal').textContent=out.value+' px';
 };
 bind('gapIn','input',gap);
 bind('gapOut','input',gap);

 bind('composeToggle','click',()=>{
  const b=$('composeToggle'),on=b.dataset.on!=='1';
  b.dataset.on=on?'1':'0';
  all('[data-compose]').forEach((e,i)=>{
   e.style.background=on?['#FAAA28','#A0191E','#EB5A23','#FCE6B8'][i]:'';
  });
  b.textContent=on?'Restaurar composição':'Comparar excesso de cores';
 });

 all('[data-toast]').forEach(b=>b.onclick=()=>{
  const miniToast=$('toastMini');
  if(!miniToast)return;
  clearTimeout(timer);
  miniToast.querySelector('.toast')?.remove();
  const t=document.createElement('div');
  t.className='toast';
  t.setAttribute('role','status');
  const messages=['Registro salvo.','Não foi possível salvar.','Seu perfil não possui permissão.','Revise os campos obrigatórios.','Registro indisponível.','Informações atualizadas.'];
  t.innerHTML=`<div class="row spread"><b>${b.textContent}</b><button aria-label="Fechar mensagem">×</button></div><p>${messages[+b.dataset.toast]}</p>`;
  miniToast.querySelector('.mini-right').append(t);
  t.querySelector('button').onclick=()=>{clearTimeout(timer);t.remove()};
  timer=setTimeout(()=>t.remove(),4000);
 });

 all('[data-content]').forEach(b=>b.onclick=()=>{
  all('[data-content]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  const m=$('contentMini');
  if(!m)return;
  const c={
   dashboard:dashboard(),
   records:'<h3>Registros</h3><div class="card"><b>Consulta de registros</b><p>Formação territorial</p><hr><p>Organização documental</p><hr><p>Participação comunitária</p></div>',
   formation:'<h3>Formação</h3><div class="card accent"><b>24 formações disponíveis</b></div><div class="card">Formação territorial · 32 participantes</div><div class="card">Gestão comunitária · 24 participantes</div>'
  };
  m.querySelector('.mini-content').innerHTML=c[b.dataset.content];
  const heading=m.querySelector('.mini-head>span');
  if(heading)heading.textContent=b.textContent;
  m.querySelector('.mini-content').scrollTop=0;
 });

 bind('scrollStart','click',()=>{
  const e=$('scrollMini')?.querySelector('.mini-content');
  if(e)e.scrollTop=0;
 });
 bind('scrollEnd','click',()=>{
  const e=$('scrollMini')?.querySelector('.mini-content');
  if(e)e.scrollTop=e.scrollHeight;
 });
 bind('scrollSide','click',()=>{
  const m=$('scrollMini');
  const e=m?.querySelector('.mini-side');
  if(!e)return;
  if(m.classList.contains('mobile'))m.classList.toggle('open');
  else e.scrollTop=e.scrollHeight;
 });

 bind('openModal','click',()=>{
  const m=$('modalMini');
  if(!m)return;
  const right=m.querySelector('.mini-right');
  const bg=[m.querySelector('.mini-side'),m.querySelector('.mini-head'),m.querySelector('.mini-content')];
  const o=document.createElement('div');
  o.className='overlay';
  o.innerHTML=`<div class="modalbox" role="dialog" aria-modal="true" aria-label="Cadastrar turma"><div class="row spread"><b class="red">Cadastrar turma</b><button id="modalBack" type="button">← Voltar</button></div><form id="modalForm" class="stack"><label>Nome da turma<input id="modalName" required></label><label>Finalidade<select id="modalPurpose"><option value="">Selecione</option><option>Cadastro</option><option>Atualização</option><option>Consentimento</option></select></label><label class="consent-line"><input id="modalConsent" type="checkbox">Li e compreendi as informações apresentadas.</label><button class="primary" type="submit">Confirmar escolha</button></form><div id="discard" class="card accent" hidden><b>Descartar alterações?</b><div class="row"><button id="discardYes" type="button">Descartar</button><button id="discardNo" class="primary" type="button">Continuar editando</button></div></div></div>`;
  right.append(o);
  bg.forEach(x=>x.inert=true);
  $('controles').inert=true;
  const close=msg=>{
   o.remove();
   bg.forEach(x=>x.inert=false);
   $('controles').inert=false;
   modalExit=null;
   $('modalFeedback').textContent=msg;
   $('openModal').focus();
  };
  modalExit=()=>{
   const dirty=$('modalName').value||$('modalPurpose').value||$('modalConsent').checked;
   if(dirty){
    $('discard').hidden=false;
    $('discardNo').focus();
   }else close('Janela encerrada.');
  };
  $('modalBack').onclick=modalExit;
  $('discardYes').onclick=()=>close('Alterações descartadas.');
  $('discardNo').onclick=()=>{
   $('discard').hidden=true;
   $('modalName').focus();
  };
  $('modalForm').onsubmit=e=>{
   e.preventDefault();
   close('Escolha registrada na demonstração. Nenhum dado foi enviado.');
  };
  o.onkeydown=e=>{
   if(e.key==='Tab'){
    const f=all('button,input,select',o).filter(x=>x.getClientRects().length&&!x.disabled);
    if(e.shiftKey&&document.activeElement===f[0]){
     e.preventDefault();
     f.at(-1).focus();
    }else if(!e.shiftKey&&document.activeElement===f.at(-1)){
     e.preventDefault();
     f[0].focus();
    }
   }
  };
  $('modalName').focus();
 });

 bind('validateDemo','submit',e=>{
  e.preventDefault();
  let first=null;
  const rules=[
   ['formName','errName',x=>x.value.trim().length>=3,'Informe pelo menos 3 caracteres.'],
   ['formEmail','errEmail',x=>x.value&&x.validity.valid,'Informe um e-mail válido.'],
   ['formSeats','errSeats',x=>x.value&&x.validity.valid,'Informe um inteiro entre 1 e 100.']
  ];
  rules.forEach(([id,err,test,msg])=>{
   const el=$(id),ok=!!test(el);
   $(err).textContent=ok?'':msg;
   el.classList.toggle('invalid',!ok);
   el.setAttribute('aria-invalid',String(!ok));
   if(!ok&&!first)first=el;
  });
  $('confirmDemo').hidden=!!first;
  $('reviewResult').textContent=first?'Corrija os campos indicados.':`${$('formName').value} · ${$('formEmail').value} · ${$('formSeats').value} vagas`;
  if(first)first.focus();
 });
 all('#validateDemo input').forEach(e=>e.oninput=()=>{
  if(e.getAttribute('aria-invalid')==='true'){
   const ok=e.id==='formName'?e.value.trim().length>=3:!!e.value&&e.validity.valid;
   if(ok){
    e.setAttribute('aria-invalid','false');
    e.classList.remove('invalid');
    $(e.getAttribute('aria-describedby')).textContent='';
   }
  }
  $('confirmDemo').hidden=true;
  $('reviewResult').textContent='Revise os dados atualizados antes de confirmar.';
 });
 bind('confirmDemo','click',()=>{
  $('reviewResult').textContent='Cadastro simulado. Nenhum dado foi enviado.';
  $('confirmDemo').hidden=true;
 });
 bind('backCover','click',()=>show(0));
}

slides.forEach((s,i)=>{
 const b=document.createElement('button');
 b.textContent=`${String(i+1).padStart(2,'0')} · ${s.t}`;
 b.onclick=()=>{
  $('indice').close();
  show(i);
  slide.focus({preventScroll:true});
 };
 $('lista').append(b);
});

$('anterior').onclick=()=>show(current-1);
$('proximo').onclick=()=>show(current+1);
$('seletor').onclick=()=>$('indice').showModal();
$('notas').onclick=()=>$('painel-notas').showModal();
$('finalizar').onclick=()=>$('fim').showModal();
$('reiniciar').onclick=()=>{
 $('fim').close();
 show(0);
};
all('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).close());

async function fullscreen(){
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else await document.documentElement.requestFullscreen();
 }catch(e){
  $('anuncio').textContent='Tela cheia não disponível neste navegador.';
 }
}
$('tela').onclick=fullscreen;
document.addEventListener('fullscreenchange',()=>{
 $('tela').firstElementChild.textContent=document.fullscreenElement?'fullscreen_exit':'fullscreen';
});

document.addEventListener('keydown',e=>{
 if(modalExit){
  if(e.key==='Escape'){
   e.preventDefault();
   modalExit();
  }
  return;
 }
 if(document.querySelector('dialog[open]')||e.ctrlKey||e.altKey||e.metaKey||e.target.closest('input,textarea,select,[contenteditable]'))return;
 if(e.key==='ArrowRight'||e.key==='PageDown'||(e.code==='Space'&&!e.target.closest('button,a'))){
  e.preventDefault();
  if(current<slides.length-1)show(current+1);
 }else if(e.key==='ArrowLeft'||e.key==='PageUp'){
  e.preventDefault();
  if(current>0)show(current-1);
 }else if(e.key==='Home'){
  e.preventDefault();
  show(0);
 }else if(e.key==='End'){
  e.preventDefault();
  show(slides.length-1);
 }else if(e.key.toLowerCase()==='f'){
  e.preventDefault();
  fullscreen();
 }else if(e.key.toLowerCase()==='n'){
  $('painel-notas').showModal();
 }else if(e.key.toLowerCase()==='g'){
  $('indice').showModal();
 }
});

function fromHash(){
 const i=Number(location.hash.match(/^#slide-(\d+)$/)?.[1]||1)-1;
 show(i,'none');
}
window.addEventListener('popstate',fromHash);
show(Number(location.hash.match(/^#slide-(\d+)$/)?.[1]||1)-1,'replace');

(()=>{
 const stage=document.getElementById('palco');
 const page=document.getElementById('slide');
 const desktop=matchMedia('(min-width:801px) and (min-aspect-ratio:4/3)');
 let frame=0;
 function fit(){
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>{
   if(!desktop.matches){
    page.style.removeProperty('--fit');
    return;
   }
   const width=Math.max(page.offsetWidth,page.scrollWidth);
   const height=Math.max(page.offsetHeight,page.scrollHeight);
   if(!width||!height)return;
   const scale=Math.min(stage.clientWidth/width,stage.clientHeight/height);
   page.style.setProperty('--fit',String(scale));
  });
 }
 const observer=new ResizeObserver(fit);
 observer.observe(stage);
 observer.observe(page);
 new MutationObserver(fit).observe(page,{childList:true,subtree:true,characterData:true});
 desktop.addEventListener('change',fit);
 window.addEventListener('resize',fit);
 document.addEventListener('fullscreenchange',fit);
 document.fonts?.ready.then(fit);
 fit();
})();
