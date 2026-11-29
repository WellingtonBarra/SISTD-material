const cssIndicador = `
.si-indicador{--si-bg:#FDF8F2;--si-text:#2A211A;--si-muted:#6E6256;--si-border:#D8CCBC;--si-accent:#A0191E;--si-accent-soft:#E5C8CB;--si-accent-2:#EB5A23;--si-track:#EFE4D7;--si-success:#8D6B14;display:grid;gap:16px;width:100%;max-width:420px;padding:18px;border-radius:16px;border:1px solid var(--si-border);background:var(--si-bg);color:var(--si-text);box-shadow:0 1px 0 rgba(0,0,0,.03)}
.si-indicador *{box-sizing:border-box}
.si-compacto{max-width:340px}.si-medio{max-width:420px}.si-amplo{max-width:520px}.si-horizontal{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}.si-detalhado{max-width:560px}
.si-header{display:grid;gap:4px}.si-eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--si-muted);font-weight:600}.si-title{font-size:26px;line-height:1.15;font-weight:600}.si-subtitle{font-size:13px;color:var(--si-muted);line-height:1.45}
.si-kpis{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(96px,1fr))}.si-kpi{padding:12px;border-radius:12px;background:color-mix(in srgb,var(--si-bg) 86%,var(--si-track));border:1px solid color-mix(in srgb,var(--si-border) 80%,transparent)}
.si-kpi-label{font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--si-muted);font-weight:600}.si-kpi-value{font-size:28px;font-weight:600;line-height:1.1;margin-top:4px}.si-kpi-note{font-size:12px;color:var(--si-muted);margin-top:4px}
.si-chart{display:grid;gap:12px}.si-axis{position:relative;height:180px;padding:8px 0 26px;border-bottom:1px solid var(--si-border)}.si-grid{position:absolute;inset:10px 0 26px 0;background:linear-gradient(to top,transparent 0 24%,color-mix(in srgb,var(--si-border) 66%,transparent) 24% 25%,transparent 25% 49%,color-mix(in srgb,var(--si-border) 66%,transparent) 49% 50%,transparent 50% 74%,color-mix(in srgb,var(--si-border) 66%,transparent) 74% 75%,transparent 75%)}
.si-vbars{position:relative;z-index:1;height:100%;display:grid;gap:10px;align-items:end}.si-vbars.cols-4{grid-template-columns:repeat(4,1fr)}.si-vbars.cols-5{grid-template-columns:repeat(5,1fr)}.si-vbars.cols-6{grid-template-columns:repeat(6,1fr)}.si-vbars.cols-7{grid-template-columns:repeat(7,1fr)}
.si-vitem{display:grid;gap:8px;align-items:end;justify-items:center;height:100%;min-width:0}.si-vpair{display:flex;align-items:flex-end;justify-content:center;gap:6px;height:100%;width:100%}.si-bar{width:100%;max-width:22px;border-radius:10px 10px 4px 4px;background:var(--si-accent);min-height:6px}.si-bar.alt{background:var(--si-accent-2)}.si-bar.soft{background:var(--si-accent-soft)}.si-vlabel{font-size:11px;color:var(--si-muted);text-align:center;line-height:1.2;word-break:break-word}
.si-hbars{display:grid;gap:10px}.si-row{display:grid;grid-template-columns:minmax(86px,.7fr) minmax(0,1fr) auto;gap:10px;align-items:center}.si-row-label{font-size:12px;color:var(--si-text);min-width:0}.si-row-value{font-size:12px;color:var(--si-muted)}.si-track{position:relative;height:12px;background:var(--si-track);border-radius:999px;overflow:hidden}.si-fill{position:absolute;inset:0 auto 0 0;border-radius:999px;background:var(--si-accent)}.si-fill.alt{background:var(--si-accent-2)}.si-fill.soft{background:var(--si-accent-soft)}.si-marker{position:absolute;top:-3px;width:2px;height:18px;background:var(--si-text);opacity:.45;border-radius:2px}
.si-legend{display:flex;flex-wrap:wrap;gap:10px 14px}.si-key{display:inline-flex;align-items:center;gap:8px;font-size:12px;color:var(--si-muted)}.si-swatch{width:10px;height:10px;border-radius:3px;background:var(--si-accent)}.si-swatch.alt{background:var(--si-accent-2)}.si-swatch.soft{background:var(--si-accent-soft)}
.si-ring{width:140px;height:140px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--si-accent) 0deg,var(--si-accent) var(--deg),var(--si-track) var(--deg) 360deg);padding:14px}.si-ring-hole{width:100%;height:100%;border-radius:50%;background:var(--si-bg);display:grid;place-items:center;text-align:center;padding:10px}.si-ring-main{font-size:28px;font-weight:600}.si-ring-sub{font-size:12px;color:var(--si-muted)}
.si-progress-col{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center}.si-thermo{position:relative;width:48px;height:158px;padding:6px;border-radius:999px;background:var(--si-track);display:flex;align-items:flex-end}.si-thermo-fill{width:100%;border-radius:999px;background:linear-gradient(to top,var(--si-accent),var(--si-accent-2));min-height:8px}.si-thermo-bulb{position:absolute;bottom:-12px;left:50%;transform:translateX(-50%);width:62px;height:62px;border-radius:50%;background:var(--si-track);display:grid;place-items:center}.si-thermo-core{width:34px;height:34px;border-radius:50%;background:var(--si-accent)}
.si-steps{display:grid;gap:12px}.si-step-line{display:grid;grid-template-columns:repeat(var(--count),1fr);gap:12px}.si-step{display:grid;gap:8px;justify-items:center;text-align:center}.si-dot{width:18px;height:18px;border-radius:50%;border:2px solid var(--si-accent);background:var(--si-bg)}.si-dot.done{background:var(--si-accent)}.si-dot.partial{background:linear-gradient(to right,var(--si-accent) 50%,var(--si-bg) 50%)}.si-step-label{font-size:11px;color:var(--si-muted)}
.si-spark-wrap{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:end}.si-big{font-size:34px;font-weight:600;line-height:1}.si-change{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:color-mix(in srgb,var(--si-accent-soft) 44%,var(--si-bg));font-size:12px;color:var(--si-text);width:max-content}.si-svg{width:100%;height:auto;display:block}.si-donut-grid{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center}.si-list{display:grid;gap:8px}.si-list-item{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center}.si-index{width:24px;height:24px;border-radius:8px;background:var(--si-track);display:grid;place-items:center;font-size:11px;color:var(--si-muted)}
.si-waffle{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;max-width:170px}.si-waffle-cell{aspect-ratio:1;border-radius:8px;background:var(--si-track)}.si-waffle-cell.on{background:var(--si-accent)}.si-waffle-cell.alt{background:var(--si-accent-2)}.si-scatter{position:relative;height:190px;border:1px solid var(--si-border);border-radius:14px;background:linear-gradient(to right,transparent 0 24%,color-mix(in srgb,var(--si-border) 60%,transparent) 24% 25%,transparent 25% 49%,color-mix(in srgb,var(--si-border) 60%,transparent) 49% 50%,transparent 50% 74%,color-mix(in srgb,var(--si-border) 60%,transparent) 74% 75%,transparent 75%),linear-gradient(to top,transparent 0 24%,color-mix(in srgb,var(--si-border) 60%,transparent) 24% 25%,transparent 25% 49%,color-mix(in srgb,var(--si-border) 60%,transparent) 49% 50%,transparent 50% 74%,color-mix(in srgb,var(--si-border) 60%,transparent) 74% 75%,transparent 75%)}.si-point{position:absolute;transform:translate(-50%,-50%);border-radius:50%;background:var(--si-accent)}.si-point.alt{background:var(--si-accent-2)}.si-radar{display:grid;place-items:center}.si-radar svg,.si-tree svg,.si-flow svg,.si-timeline svg,.si-sunburst svg{width:100%;max-width:280px;height:auto;display:block}.si-treemap{display:grid;grid-template-columns:1.4fr 1fr;grid-template-rows:repeat(2,72px);gap:8px}.si-tile{border-radius:14px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;background:var(--si-track)}.si-tile.accent{background:color-mix(in srgb,var(--si-accent) 18%,var(--si-bg))}.si-tile.alt{background:color-mix(in srgb,var(--si-accent-2) 18%,var(--si-bg))}.si-tile strong{font-size:18px}.si-funnel{display:grid;gap:8px}.si-funnel-step{height:40px;border-radius:12px;display:grid;place-items:center;color:var(--si-text);font-weight:500;background:var(--si-track)}.si-status-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.si-status{padding:12px;border-radius:12px;border:1px solid var(--si-border);background:var(--si-bg);display:grid;gap:6px;justify-items:start}.si-status-mark{width:12px;height:12px;border-radius:50%;background:var(--si-track)}.si-status.on .si-status-mark{background:var(--si-accent)}.si-status.mid .si-status-mark{background:var(--si-accent-2)}
.si-heatmap{display:grid;grid-template-columns:repeat(7,1fr);gap:8px}.si-heat{display:grid;gap:6px;justify-items:center}.si-heat-box{width:100%;aspect-ratio:1;border-radius:10px;background:var(--si-track)}.si-footer{padding-top:4px;border-top:1px solid var(--si-border)}.si-note{font-size:12px;color:var(--si-muted)}.si-details{font-size:12px;color:var(--si-muted)} details.si-details summary{cursor:pointer}
@media (max-width:520px){.si-indicador{padding:14px;border-radius:14px}.si-horizontal{grid-template-columns:1fr}.si-ring{width:122px;height:122px}.si-chart{gap:10px}.si-axis{height:160px}}
`;

function renderIndicador(modelo, config){
  const esc = s => String(s ?? '').replace(/[&<>"']/g, a => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
  const dados = (config.dados || []).map(d => ({rotulo:String(d.rotulo ?? ''), valor:Number(d.valor || 0), meta:Number(d.meta || 0)}));
  const tema = (window.esquemasPaleta || {})[config.tema] || {bg:'#FDF8F2',text:'#2A211A',muted:'#6E6256',border:'#D8CCBC',accent:'#A0191E',accentSoft:'#E5C8CB',accent2:'#EB5A23',track:'#EFE4D7',success:'#8D6B14'};
  const style = `--si-bg:${tema.bg};--si-text:${tema.text};--si-muted:${tema.muted};--si-border:${tema.border};--si-accent:${tema.accent};--si-accent-soft:${tema.accentSoft};--si-accent-2:${tema.accent2};--si-track:${tema.track};--si-success:${tema.success};`;
  const sum = dados.reduce((a,b)=>a+b.valor,0);
  const max = Math.max(1,...dados.map(d=>Math.max(d.valor,d.meta)));
  const fmt = n => Number.isFinite(n) ? new Intl.NumberFormat('pt-BR',{maximumFractionDigits:1}).format(n) : '0';
  const pct = (a,b)=> b>0 ? `${Math.round(a/b*100)}%` : '0%';
  const ratio = (a,b)=> b>0 ? Math.max(0,Math.min(1,a/b)) : 0;
  const note = txt => `<div class="si-footer"><p class="si-note">${txt}</p></div>`;
  const details = `<details class="si-details"><summary>Dados utilizados</summary>${dados.map(d=>`<div>${esc(d.rotulo)} · ${fmt(d.valor)}${d.meta?` · ref. ${fmt(d.meta)}`:''}</div>`).join('')}</details>`;
  const header = `<div class="si-header"><div class="si-eyebrow">${esc(modelo.familia)}</div><div class="si-title">${esc(config.titulo || modelo.nome)}</div><p class="si-subtitle">${esc(config.descricao || modelo.descricao)}</p></div>`;
  const metric = label => config.unidade ? `${label} ${esc(config.unidade)}` : label;
  const barsHorizontal = (list, compare=false)=>`<div class="si-hbars">${list.map(d=>`<div class="si-row"><div class="si-row-label">${esc(d.rotulo)}</div><div class="si-track"><div class="si-fill" style="width:${ratio(d.valor,max)*100}%"></div>${compare?`<div class="si-fill alt" style="width:${ratio(d.meta,max)*100}%;opacity:.45"></div>`:''}${d.meta>0?`<div class="si-marker" style="left:${ratio(d.meta,max)*100}%"></div>`:''}</div><div class="si-row-value">${fmt(d.valor)}</div></div>`).join('')}</div>`;
  const linePath = values => {
    const w=260,h=90,pad=10,m=Math.max(1,...values);
    return values.map((v,i)=>`${i===0?'M':'L'} ${pad + (w-pad*2)*(i/(Math.max(1,values.length-1)))} ${h-pad - (h-pad*2)*(v/m)}`).join(' ');
  };
  const sparkSvg = values => `<svg viewBox="0 0 260 90" class="si-svg" role="img" aria-label="tendência"><path d="${linePath(values)}" fill="none" stroke="var(--si-accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${10 + (260-20)}" cy="${90-10 - (90-20)*(values.at(-1)/Math.max(1,...values))}" r="4.5" fill="var(--si-accent-2)"/></svg>`;
  const radarSvg = list => {
    const pts = list.map((d,i)=>{const ang=-Math.PI/2 + i*(Math.PI*2/list.length),r=38+ratio(d.valor,d.meta||100)*54; return [110+Math.cos(ang)*r,110+Math.sin(ang)*r];});
    const poly = pts.map(p=>p.join(',')).join(' ');
    const labels = list.map((d,i)=>{const ang=-Math.PI/2 + i*(Math.PI*2/list.length),r=88; return `<text x="${110+Math.cos(ang)*r}" y="${114+Math.sin(ang)*r}" text-anchor="middle" font-size="11" fill="var(--si-muted)">${esc(d.rotulo)}</text>`}).join('');
    const grids = [24,44,64].map(r=>`<polygon points="${list.map((_,i)=>{const ang=-Math.PI/2+i*(Math.PI*2/list.length); return `${110+Math.cos(ang)*r},${110+Math.sin(ang)*r}`;}).join(' ')}" fill="none" stroke="var(--si-border)"/>`).join('');
    return `<div class="si-radar"><svg viewBox="0 0 220 220" role="img" aria-label="radar">${grids}<polygon points="${poly}" fill="color-mix(in srgb,var(--si-accent) 18%,transparent)" stroke="var(--si-accent)" stroke-width="3"/>${labels}</svg></div>`;
  };
  let body = '';
  switch(modelo.tipo){
    case 'kpi-total': {
      const d = dados[0] || {valor:0,meta:0};
      body = `<div class="si-kpis"><div class="si-kpi"><div class="si-kpi-label">Total atual</div><div class="si-kpi-value">${fmt(d.valor)}</div><div class="si-kpi-note">Meta ${fmt(d.meta)}</div></div><div class="si-kpi"><div class="si-kpi-label">Variação</div><div class="si-kpi-value">${pct(d.valor-d.meta,d.meta)}</div><div class="si-kpi-note">vs. referência</div></div></div><div class="si-change">${d.valor>=d.meta?'Acima':'Abaixo'} da referência</div>`;
      break;
    }
    case 'kpi-dual':
      body = `<div class="si-kpis">${dados.slice(0,2).map(d=>`<div class="si-kpi"><div class="si-kpi-label">${esc(d.rotulo)}</div><div class="si-kpi-value">${fmt(d.valor)}</div><div class="si-kpi-note">Ref. ${fmt(d.meta)}</div></div>`).join('')}</div>`;
      break;
    case 'kpi-triplo':
      body = `<div class="si-kpis">${dados.slice(0,3).map(d=>`<div class="si-kpi"><div class="si-kpi-label">${esc(d.rotulo)}</div><div class="si-kpi-value">${fmt(d.valor)}</div></div>`).join('')}</div>`;
      break;
    case 'meta-termometro': {
      const d=dados[0]||{valor:0,meta:1};
      body = `<div class="si-progress-col"><div class="si-thermo"><div class="si-thermo-fill" style="height:${Math.max(6,ratio(d.valor,d.meta)*100)}%"></div><div class="si-thermo-bulb"><div class="si-thermo-core"></div></div></div><div class="si-kpis"><div class="si-kpi"><div class="si-kpi-label">Avanço</div><div class="si-kpi-value">${pct(d.valor,d.meta)}</div><div class="si-kpi-note">${fmt(d.valor)} de ${fmt(d.meta)}</div></div><div class="si-kpi"><div class="si-kpi-label">Falta</div><div class="si-kpi-value">${fmt(Math.max(0,d.meta-d.valor))}</div><div class="si-kpi-note">até a meta</div></div></div></div>`;
      break;
    }
    case 'meta-anel': {
      const d=dados[0]||{valor:0,meta:1}; const deg=ratio(d.valor,d.meta)*360;
      body = `<div class="si-donut-grid"><div class="si-ring" style="--deg:${deg}deg"><div class="si-ring-hole"><div class="si-ring-main">${pct(d.valor,d.meta)}</div><div class="si-ring-sub">${fmt(d.valor)} de ${fmt(d.meta)}</div></div></div><div class="si-list"><div class="si-list-item"><span class="si-index">1</span><div>${esc(d.rotulo)}</div><strong>${fmt(d.valor)}</strong></div><div class="si-list-item"><span class="si-index">2</span><div>Meta</div><strong>${fmt(d.meta)}</strong></div></div></div>`;
      break;
    }
    case 'meta-etapas':
      body = `<div class="si-steps" style="--count:${dados.length}"><div class="si-step-line">${dados.map(d=>`<div class="si-step"><div class="si-dot ${d.valor>=1?'done':d.valor>0?'partial':''}"></div><div class="si-step-label">${esc(d.rotulo)}</div></div>`).join('')}</div></div>`;
      break;
    case 'barras-capsula':
      body = barsHorizontal(dados);
      break;
    case 'colunas-par':
      body = `<div class="si-chart"><div class="si-axis"><div class="si-grid"></div><div class="si-vbars cols-${Math.min(7,Math.max(4,dados.length))}">${dados.map(d=>`<div class="si-vitem"><div class="si-vpair"><div class="si-bar" style="height:${ratio(d.valor,max)*100}%"></div><div class="si-bar alt" style="height:${ratio(d.meta,max)*100}%"></div></div><div class="si-vlabel">${esc(d.rotulo)}</div></div>`).join('')}</div></div><div class="si-legend"><span class="si-key"><span class="si-swatch"></span>Atual</span><span class="si-key"><span class="si-swatch alt"></span>Referência</span></div></div>`;
      break;
    case 'lollipop-rank': {
      const sorted=[...dados].sort((a,b)=>b.valor-a.valor);
      body = `<div class="si-list">${sorted.map((d,i)=>`<div class="si-row"><div class="si-row-label">${i+1}. ${esc(d.rotulo)}</div><div class="si-track"><div class="si-fill" style="width:${ratio(d.valor,max)*100}%"></div></div><div class="si-row-value">${fmt(d.valor)}</div></div>`).join('')}</div>`;
      break;
    }
    case 'linha-area': {
      const vals=dados.map(d=>d.valor); const path=linePath(vals);
      body = `<svg viewBox="0 0 260 110" class="si-svg"><path d="${path} L 250 100 L 10 100 Z" fill="color-mix(in srgb,var(--si-accent) 20%,transparent)"></path><path d="${path}" fill="none" stroke="var(--si-accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path></svg><div class="si-legend">${dados.map(d=>`<span class="si-key">${esc(d.rotulo)}</span>`).join('')}</div>`;
      break;
    }
    case 'linha-dupla': {
      const pa=linePath(dados.map(d=>d.valor)), pb=linePath(dados.map(d=>d.meta));
      body = `<svg viewBox="0 0 260 110" class="si-svg"><path d="${pa}" fill="none" stroke="var(--si-accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="${pb}" fill="none" stroke="var(--si-accent-2)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path></svg><div class="si-legend"><span class="si-key"><span class="si-swatch"></span>Série A</span><span class="si-key"><span class="si-swatch alt"></span>Série B</span></div>`;
      break;
    }
    case 'spark-resumo': {
      const vals=dados.map(d=>d.valor), first=vals[0]||0, last=vals.at(-1)||0;
      body = `<div class="si-spark-wrap"><div><div class="si-big">${fmt(last)}</div><div class="si-change">${last>=first?'+':''}${fmt(last-first)} no período</div></div>${sparkSvg(vals)}</div>`;
      break;
    }
    case 'rosca-central': {
      let acc=0; const total=Math.max(1,sum); const stops=dados.map((d,i)=>{const start=acc/total*360; acc+=d.valor; const end=acc/total*360; const color=i%3===0?'var(--si-accent)':i%3===1?'var(--si-accent-2)':'var(--si-accent-soft)'; return `${color} ${start}deg ${end}deg`;}).join(',');
      body = `<div class="si-donut-grid"><div class="si-ring" style="background:conic-gradient(${stops})"><div class="si-ring-hole"><div class="si-ring-main">${fmt(sum)}</div><div class="si-ring-sub">Total</div></div></div><div class="si-list">${dados.map((d,i)=>`<div class="si-list-item"><span class="si-swatch ${i%3===1?'alt':i%3===2?'soft':''}"></span><div>${esc(d.rotulo)}</div><strong>${pct(d.valor,total)}</strong></div>`).join('')}</div></div>`;
      break;
    }
    case 'barra-100': {
      const total=Math.max(1,sum); let acc=0;
      body = `<div class="si-track" style="height:18px">${dados.map((d,i)=>{const w=ratio(d.valor,total)*100; const cls=i%3===1?' alt':i%3===2?' soft':''; const html=`<div class="si-fill${cls}" style="left:${acc}%;width:${w}%"></div>`; acc+=w; return html;}).join('')}</div><div class="si-legend">${dados.map((d,i)=>`<span class="si-key"><span class="si-swatch ${i%3===1?'alt':i%3===2?'soft':''}"></span>${esc(d.rotulo)} · ${pct(d.valor,total)}</span>`).join('')}</div>`;
      break;
    }
    case 'waffle-20': {
      const total=Math.max(1,sum); let cells=[]; dados.forEach((d,i)=>{const n=Math.round(d.valor/total*20); for(let j=0;j<n;j++) cells.push(i%3===0?'on':i%3===1?'alt':'soft');}); while(cells.length<20) cells.push(''); cells=cells.slice(0,20);
      body = `<div class="si-donut-grid"><div class="si-waffle">${cells.map(c=>`<div class="si-waffle-cell ${c}"></div>`).join('')}</div><div class="si-list">${dados.map((d,i)=>`<div class="si-list-item"><span class="si-swatch ${i%3===1?'alt':i%3===2?'soft':''}"></span><div>${esc(d.rotulo)}</div><strong>${pct(d.valor,total)}</strong></div>`).join('')}</div></div>`;
      break;
    }
    case 'histograma-card':
      body = `<div class="si-chart"><div class="si-axis"><div class="si-grid"></div><div class="si-vbars cols-${dados.length}">${dados.map(d=>`<div class="si-vitem"><div class="si-bar soft" style="height:${ratio(d.valor,max)*100}%"></div><div class="si-vlabel">${esc(d.rotulo)}</div></div>`).join('')}</div></div></div>`;
      break;
    case 'boxplot-card': {
      const [mi,q1,me,q3,ma]=dados.map(d=>d.valor);
      const minV=Math.min(mi,q1,me,q3,ma), maxV=Math.max(mi,q1,me,q3,ma), span=maxV-minV||1;
      const pos=v=>10+(v-minV)/span*240;
      body = `<svg viewBox="0 0 260 100" class="si-svg"><line x1="${pos(mi)}" y1="50" x2="${pos(ma)}" y2="50" stroke="var(--si-text)" stroke-width="2"/><line x1="${pos(mi)}" y1="36" x2="${pos(mi)}" y2="64" stroke="var(--si-text)"/><line x1="${pos(ma)}" y1="36" x2="${pos(ma)}" y2="64" stroke="var(--si-text)"/><rect x="${pos(q1)}" y="30" width="${Math.max(10,pos(q3)-pos(q1))}" height="40" rx="10" fill="color-mix(in srgb,var(--si-accent) 18%,var(--si-bg))" stroke="var(--si-accent)"/><line x1="${pos(me)}" y1="30" x2="${pos(me)}" y2="70" stroke="var(--si-accent-2)" stroke-width="3"/></svg><div class="si-legend"><span class="si-key">Mín ${fmt(mi)}</span><span class="si-key">Mediana ${fmt(me)}</span><span class="si-key">Máx ${fmt(ma)}</span></div>`;
      break;
    }
    case 'dotplot-card': {
      const minV=Math.min(...dados.map(d=>d.valor)), maxV=Math.max(...dados.map(d=>d.valor)), span=maxV-minV||1;
      body = `<div class="si-scatter">${dados.map((d,i)=>`<div class="si-point ${i%3===1?'alt':''}" style="left:${8+(d.valor-minV)/span*84}%;top:${70-(i%4)*12}% ;width:10px;height:10px"></div>`).join('')}</div><div class="si-legend"><span class="si-key">Escala de ${fmt(minV)} a ${fmt(maxV)}</span></div>`;
      break;
    }
    case 'scatter-card': {
      const maxX=Math.max(1,...dados.map(d=>d.meta)), maxY=Math.max(1,...dados.map(d=>d.valor));
      body = `<div class="si-scatter">${dados.map((d,i)=>`<div class="si-point ${i%2?'alt':''}" style="left:${10+ d.meta/maxX*80}%;top:${90- d.valor/maxY*80}%;width:12px;height:12px"></div>`).join('')}</div><div class="si-legend"><span class="si-key">X: referência</span><span class="si-key">Y: observado</span></div>`;
      break;
    }
    case 'bubble-card': {
      const maxX=Math.max(1,...dados.map(d=>d.meta)), maxY=Math.max(1,...dados.map(d=>d.valor)), maxZ=Math.max(1,...dados.map(d=>d.valor+d.meta));
      body = `<div class="si-scatter">${dados.map((d,i)=>`<div class="si-point ${i%2?'alt':''}" style="left:${12+ d.meta/maxX*76}%;top:${88- d.valor/maxY*76}%;width:${16+(d.valor+d.meta)/maxZ*24}px;height:${16+(d.valor+d.meta)/maxZ*24}px;opacity:.78"></div>`).join('')}</div><div class="si-legend"><span class="si-key">Tamanho da bolha = intensidade combinada</span></div>`;
      break;
    }
    case 'radial-spokes':
      body = radarSvg(dados);
      break;
    case 'treemap-card': {
      const sorted=[...dados].sort((a,b)=>b.valor-a.valor);
      body = `<div class="si-treemap"><div class="si-tile accent" style="grid-row:1 / span 2"><div>${esc(sorted[0].rotulo)}</div><strong>${fmt(sorted[0].valor)}</strong></div><div class="si-tile alt"><div>${esc(sorted[1].rotulo)}</div><strong>${fmt(sorted[1].valor)}</strong></div><div class="si-tile"><div>${esc(sorted[2].rotulo)}</div><strong>${fmt(sorted[2].valor)}</strong></div></div><div class="si-legend">${sorted.slice(3).map(d=>`<span class="si-key">${esc(d.rotulo)} · ${fmt(d.valor)}</span>`).join('')}</div>`;
      break;
    }
    case 'sunburst-card': {
      let acc=0,total=Math.max(1,sum); const rings=dados.map((d,i)=>{const start=acc/total*360;acc+=d.valor;const end=acc/total*360;const color=i%3===0?'var(--si-accent)':i%3===1?'var(--si-accent-2)':'var(--si-accent-soft)';return `${color} ${start}deg ${end}deg`;}).join(',');
      body = `<div class="si-radar"><div class="si-ring" style="width:170px;height:170px;background:conic-gradient(${rings});padding:30px"><div class="si-ring-hole"></div></div></div><div class="si-legend">${dados.map((d,i)=>`<span class="si-key"><span class="si-swatch ${i%3===1?'alt':i%3===2?'soft':''}"></span>${esc(d.rotulo)} · ${pct(d.valor,total)}</span>`).join('')}</div>`;
      break;
    }
    case 'nest-card':
      body = `<div class="si-kpi" style="padding:0;overflow:hidden"><div class="si-kpi" style="margin:10px;background:color-mix(in srgb,var(--si-accent) 14%,var(--si-bg))"><div class="si-kpi-label">${esc(dados[0].rotulo)}</div><div class="si-kpi-value">${fmt(dados[0].valor)}</div><div class="si-kpis"><div class="si-kpi"><div class="si-kpi-label">${esc(dados[1].rotulo)}</div><div class="si-kpi-value">${fmt(dados[1].valor)}</div></div><div class="si-kpi"><div class="si-kpi-label">${esc(dados[2].rotulo)}</div><div class="si-kpi-value">${fmt(dados[2].valor)}</div></div><div class="si-kpi"><div class="si-kpi-label">${esc(dados[3].rotulo)}</div><div class="si-kpi-value">${fmt(dados[3].valor)}</div></div></div></div></div>`;
      break;
    case 'funnel-card': {
      const maxV=Math.max(1,...dados.map(d=>d.valor));
      body = `<div class="si-funnel">${dados.map((d,i)=>`<div class="si-funnel-step" style="width:${50+ratio(d.valor,maxV)*50}%;justify-self:center;background:${i%2?'color-mix(in srgb,var(--si-accent-2) 18%,var(--si-bg))':'color-mix(in srgb,var(--si-accent) 18%,var(--si-bg))'}">${esc(d.rotulo)} · ${fmt(d.valor)}</div>`).join('')}</div>`;
      break;
    }
    case 'sankey-card': {
      body = `<svg viewBox="0 0 280 140" class="si-svg" role="img" aria-label="fluxo"><rect x="18" y="28" width="48" height="24" rx="10" fill="var(--si-accent)"/><rect x="108" y="20" width="60" height="24" rx="10" fill="var(--si-accent-soft)"/><rect x="108" y="82" width="60" height="24" rx="10" fill="var(--si-accent-2)"/><rect x="210" y="52" width="52" height="24" rx="10" fill="var(--si-track)" stroke="var(--si-border)"/><path d="M66 40 C 84 40, 86 32, 108 32" fill="none" stroke="var(--si-accent)" stroke-width="14" stroke-linecap="round" opacity=".7"/><path d="M66 40 C 84 40, 86 94, 108 94" fill="none" stroke="var(--si-accent-2)" stroke-width="10" stroke-linecap="round" opacity=".68"/><path d="M168 32 C 186 32, 190 64, 210 64" fill="none" stroke="var(--si-accent-soft)" stroke-width="10" stroke-linecap="round" opacity=".85"/><path d="M168 94 C 186 94, 190 64, 210 64" fill="none" stroke="var(--si-accent-2)" stroke-width="7" stroke-linecap="round" opacity=".8"/></svg>`;
      break;
    }
    case 'timeline-card': {
      body = `<svg viewBox="0 0 300 80" class="si-svg"> <line x1="24" y1="40" x2="276" y2="40" stroke="var(--si-border)" stroke-width="3"/> ${dados.map((d,i)=>`<circle cx="${32+i*(240/(dados.length-1||1))}" cy="40" r="9" fill="${i===dados.length-1?'var(--si-accent-2)':'var(--si-accent)'}"/><text x="${32+i*(240/(dados.length-1||1))}" y="20" text-anchor="middle" font-size="10" fill="var(--si-muted)">${esc(d.rotulo)}</text>`).join('')}</svg>`;
      break;
    }
    case 'status-grid':
      body = `<div class="si-status-grid">${dados.map(d=>`<div class="si-status ${d.valor>=1?'on':d.valor>0?'mid':''}"><div class="si-status-mark"></div><div>${esc(d.rotulo)}</div></div>`).join('')}</div>`;
      break;
    case 'bullet-list':
      body = barsHorizontal(dados,true);
      break;
    case 'heatmap-card': {
      const maxH=Math.max(1,...dados.map(d=>d.valor));
      body = `<div class="si-heatmap">${dados.map(d=>`<div class="si-heat"><div class="si-heat-box" style="background:color-mix(in srgb,var(--si-accent) ${20+ratio(d.valor,maxH)*65}%,var(--si-bg))"></div><div class="si-vlabel">${esc(d.rotulo)}</div></div>`).join('')}</div>`;
      break;
    }
    default:
      body = barsHorizontal(dados);
  }
  return `<section class="si-indicador si-${esc(config.layout || 'vertical')} si-${esc(config.largura || 'medio')}" style="${style}">${header}<div class="si-chart">${body}</div>${note(metric('Prévia ilustrativa para experimentação institucional.'))}${details}</section>`;
}
