(()=>{
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
const st=document.createElement('style');st.textContent=cssIndicador;document.head.append(st);
let favoritos=new Set();try{favoritos=new Set(JSON.parse(localStorage.getItem('sistid-favoritos')||'[]'))}catch{}
let modeloAtual=null, configAtual=null, aba='prompt';
const defaults = {tema:'creme',layout:'vertical',largura:'medio',unidade:''};
const families=[...new Set(modelos.map(m=>m.familia))];
$('familia').innerHTML='<option value="">Todas</option>'+families.map(f=>`<option>${esc(f)}</option>`).join('');
function aviso(msg){const el=$('aviso');el.textContent=msg;el.hidden=false;clearTimeout(aviso.t);aviso.t=setTimeout(()=>el.hidden=true,2200)}
function salvarFav(){localStorage.setItem('sistid-favoritos',JSON.stringify([...favoritos]))}
function badgeNivel(n){return n==='elaborado'?'Elaborado':'Simples'}
function contagem(texto){$('contagem').textContent=texto}
function filtrar(){
  const q=$('busca').value.trim().toLowerCase(),familia=$('familia').value,nivel=$('nivel').value,soFav=$('favoritos').checked;
  const itens=modelos.filter(m=>{
    if(familia&&m.familia!==familia)return false;
    if(nivel&&m.nivel!==nivel)return false;
    if(soFav&&!favoritos.has(m.id))return false;
    if(!q)return true;
    const campo=`${m.id} ${m.familia} ${m.nome} ${m.descricao} ${m.tipo}`.toLowerCase();
    return campo.includes(q);
  });
  renderGaleria(itens);
}
function card(m){
  const cfg={titulo:m.nome,descricao:m.descricao,unidade:'',tema:'creme',layout:'vertical',largura:'medio',dados:JSON.parse(JSON.stringify(m.dados))};
  return `<article class="cartao"><div class="cartao-topo"><span>${esc(m.id)} · ${esc(m.familia)} · ${badgeNivel(m.nivel)}</span><button class="estrela" data-fav="${m.id}" aria-pressed="${favoritos.has(m.id)}" title="Favoritar"><span class="material-symbols-rounded">${favoritos.has(m.id)?'star':'star_outline'}</span></button></div>${renderIndicador(m,cfg)}<div class="cartao-base"><small>${esc(m.descricao)}</small><button class="botao secundario" data-abrir="${m.id}">Experimentar</button></div></article>`;
}
function renderGaleria(lista){$('galeria').innerHTML=lista.map(card).join('');contagem(`${lista.length} indicador${lista.length!==1?'es':''} encontrado${lista.length!==1?'s':''}.`);$('galeria').querySelectorAll('[data-abrir]').forEach(b=>b.onclick=()=>abrir(b.dataset.abrir));$('galeria').querySelectorAll('[data-fav]').forEach(b=>b.onclick=()=>toggleFav(b.dataset.fav));}
function toggleFav(id){favoritos.has(id)?favoritos.delete(id):favoritos.add(id);salvarFav();filtrar();}
function linhaDado(d={rotulo:'',valor:0,meta:0}){return `<tr><td><input value="${esc(d.rotulo)}" data-key="rotulo"></td><td><input type="number" step="any" min="0" value="${Number(d.valor)||0}" data-key="valor"></td><td><input type="number" step="any" min="0" value="${Number(d.meta)||0}" data-key="meta"></td><td><button type="button" title="Remover linha"><span class="material-symbols-rounded">delete</span></button></td></tr>`}
function desenharTabela(){ $('dados').innerHTML=configAtual.dados.map(linhaDado).join(''); [...$('dados').rows].forEach((tr,i)=>{tr.querySelectorAll('input').forEach(inp=>inp.oninput=()=>{configAtual.dados[i][inp.dataset.key]=inp.dataset.key==='rotulo'?inp.value:Number(inp.value||0);renderPreview();});tr.querySelector('button').onclick=()=>{configAtual.dados.splice(i,1);if(!configAtual.dados.length)configAtual.dados.push({rotulo:'Item',valor:0,meta:0});desenharTabela();renderPreview();};}); }
function renderPreview(){ $('preview').innerHTML=renderIndicador(modeloAtual,configAtual); $('lab-nota').textContent=`${modeloAtual.familia} · ${badgeNivel(modeloAtual.nivel)} · tipo ${modeloAtual.id}`; atualizarCodigo(); }
function popularPaleta(){const el=$('paleta');el.innerHTML=Object.entries(esquemasPaleta).map(([id,p])=>`<button type="button" class="chip-paleta" data-paleta="${id}" aria-pressed="${configAtual.tema===id}"><div class="swatches"><span style="background:${p.bg}"></span><span style="background:${p.accent}"></span><span style="background:${p.accent2}"></span></div><small>${esc(p.nome)}</small></button>`).join('');el.querySelectorAll('[data-paleta]').forEach(b=>b.onclick=()=>{configAtual.tema=b.dataset.paleta;popularPaleta();renderPreview();});}
function abrir(id){modeloAtual=modelos.find(m=>m.id===id);configAtual={titulo:modeloAtual.nome,descricao:modeloAtual.descricao,unidade:'',tema:'creme',layout:'vertical',largura:'medio',dados:JSON.parse(JSON.stringify(modeloAtual.dados))};$('lab-id').textContent=`Indicador ${modeloAtual.id}`;$('lab-titulo').textContent=modeloAtual.nome;$('lab-descricao').textContent=modeloAtual.descricao;$('titulo').value=configAtual.titulo;$('descricao').value=configAtual.descricao;$('unidade').value='';$('layout').value=configAtual.layout;$('largura').value=configAtual.largura;popularPaleta();desenharTabela();renderPreview();$('laboratorio').showModal();}
$('fechar').onclick=()=>$('laboratorio').close();
['titulo','descricao','unidade'].forEach(id=>$(id).oninput=()=>{configAtual[id]=$(id).value;renderPreview();});
['layout','largura'].forEach(id=>$(id).onchange=()=>{configAtual[id]=$(id).value;renderPreview();});
$('adicionar').onclick=()=>{if(configAtual.dados.length>=12)return aviso('O limite é de 12 linhas de dados.');configAtual.dados.push({rotulo:'Novo item',valor:0,meta:0});desenharTabela();renderPreview();};
$('restaurar').onclick=()=>{configAtual={...configAtual,titulo:modeloAtual.nome,descricao:modeloAtual.descricao,unidade:'',tema:'creme',layout:'vertical',largura:'medio',dados:JSON.parse(JSON.stringify(modeloAtual.dados))};$('titulo').value=configAtual.titulo;$('descricao').value=configAtual.descricao;$('unidade').value='';$('layout').value=configAtual.layout;$('largura').value=configAtual.largura;popularPaleta();desenharTabela();renderPreview();};
$('limpar').onclick=()=>{$('busca').value='';$('familia').value='';$('nivel').value='';$('favoritos').checked=false;filtrar();};
['busca','familia','nivel','favoritos'].forEach(id=>$(id).addEventListener(id==='busca'?'input':'change',filtrar));
function pacote(){
  const html=`<div id="indicador-${modeloAtual.id}"></div>`;
  const css=cssIndicador;
  const js=`const esquemasPaleta=${JSON.stringify(esquemasPaleta,null,2)};\nconst modelo=${JSON.stringify(modeloAtual,null,2)};\nconst config=${JSON.stringify(configAtual,null,2)};\n${renderIndicador.toString()}\ndocument.getElementById('indicador-${modeloAtual.id}').outerHTML=renderIndicador(modelo,config);`;
  const prompt=`Analise o projeto antes de integrar o indicador.\n\nObjetivo: inserir o indicador "${modeloAtual.nome}" da família "${modeloAtual.familia}" mantendo a identidade visual do SISTID.\n\nRegras: \n1. preserve o fundo padrão #FDF8F2 e a paleta institucional;\n2. não use sombras, degradês extravagantes ou efeitos que contrariem o manual;\n3. valide o local de inserção no projeto antes de modificar qualquer arquivo;\n4. caso seja necessário adaptar estilos, mantenha o componente isolado e coerente com o restante da interface.\n\nDados atuais:\n${JSON.stringify(configAtual.dados,null,2)}\n\nEntregue a integração completa, sem placeholders.`;
  return {html,css,js,prompt};
}
function atualizarCodigo(){const p=pacote();$('codigo').textContent=p[aba];}
$$('[data-aba]');
function $$(sel){return [...document.querySelectorAll(sel)]}
$$('[data-aba]').forEach(btn=>btn.onclick=()=>{aba=btn.dataset.aba;$$('[data-aba]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));atualizarCodigo();});
async function copiar(texto){try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(texto);else{let t=document.createElement('textarea');t.value=texto;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove();}$('estado').textContent='Conteúdo copiado.';}catch{$('estado').textContent='Não foi possível copiar automaticamente.';}}
$('copiar').onclick=()=>copiar(pacote()[aba]);
$('copiar-tudo').onclick=()=>{const p=pacote();copiar(`${p.prompt}\n\nHTML:\n${p.html}\n\nCSS:\n${p.css}\n\nJAVASCRIPT:\n${p.js}`)};
function download(nome,blob){const a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=nome;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
$('baixar-prompt').onclick=()=>download(`prompt-indicador-${modeloAtual.id}.txt`,new Blob([pacote().prompt],{type:'text/plain;charset=utf-8'}));
const fontes=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600&family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0&display=swap">`;
const iconeCss=`.material-symbols-rounded{font-family:'Material Symbols Rounded';font-weight:normal;font-style:normal;display:inline-block;white-space:nowrap;font-feature-settings:'liga';-webkit-font-smoothing:antialiased;line-height:1}`;
function completo(p,inline){const scriptInline=p.js.split('</script>').join('<\/script>');return `<!DOCTYPE html>\n<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(configAtual.titulo)}</title>${fontes}<style>body{background:#FAF0E1;margin:24px;font-family:'Google Sans',Arial,sans-serif}${iconeCss}${inline?p.css:''}</style>${inline?'':'<link rel="stylesheet" href="indicador.css">'}</head><body>${p.html}${inline?'<script>'+scriptInline+'</script>':'<script src="indicador.js"></script>'}</body></html>`;}
$('baixar-html').onclick=()=>download(`indicador-${modeloAtual.id}.html`,new Blob([completo(pacote(),true)],{type:'text/html;charset=utf-8'}));
function zip(files){const enc=new TextEncoder(),parts=[],central=[];let offset=0;function crc(a){let c=0xffffffff;for(let b of a){c^=b;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0)}return(c^0xffffffff)>>>0}function header(n){let a=new Uint8Array(n);return[a,new DataView(a.buffer)]}for(let [name,content] of Object.entries(files)){let n=enc.encode(name),data=enc.encode(content),cs=crc(data),[h,v]=header(30);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint16(12,0x21,true);v.setUint32(14,cs,true);v.setUint32(18,data.length,true);v.setUint32(22,data.length,true);v.setUint16(26,n.length,true);parts.push(h,n,data);let[ch,cv]=header(46);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x800,true);cv.setUint16(14,0x21,true);cv.setUint32(16,cs,true);cv.setUint32(20,data.length,true);cv.setUint32(24,data.length,true);cv.setUint16(28,n.length,true);cv.setUint32(42,offset,true);central.push(ch,n);offset+=h.length+n.length+data.length}let size=central.reduce((s,a)=>s+a.length,0),[end,ev]=header(22),count=Object.keys(files).length;ev.setUint32(0,0x06054b50,true);ev.setUint16(8,count,true);ev.setUint16(10,count,true);ev.setUint32(12,size,true);ev.setUint32(16,offset,true);return new Blob([...parts,...central,end],{type:'application/zip'})}
$('baixar-zip').onclick=()=>{const p=pacote();download(`SISTID-indicador-${modeloAtual.id}.zip`,zip({'index.html':completo(p,false),'indicador.css':p.css,'indicador.js':p.js,'prompt.txt':p.prompt,'dados.json':JSON.stringify(configAtual,null,2)}))};
filtrar();
})();
