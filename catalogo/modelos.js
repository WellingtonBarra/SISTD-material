const familias = [
  {
    id:'kpi', nome:'Síntese', icone:'pin', nivel:'simples',
    modelos:[
      {tipo:'kpi-total', nome:'Total com tendência', descricao:'Número principal acompanhado de variação, contexto e um pequeno comparativo visual.'},
      {tipo:'kpi-dual', nome:'Comparativo frontal', descricao:'Dois números protagonistas em um cartão equilibrado com destaque claro para o valor principal.'},
      {tipo:'kpi-triplo', nome:'Resumo em trinca', descricao:'Três indicadores enxutos em uma mesma superfície com boa leitura e hierarquia.'}
    ]
  },
  {
    id:'progresso', nome:'Metas e progresso', icone:'track_changes', nivel:'simples',
    modelos:[
      {tipo:'meta-termometro', nome:'Termômetro de meta', descricao:'Preenchimento vertical para mostrar o quanto falta ou excede em relação à meta.'},
      {tipo:'meta-anel', nome:'Anel com marco', descricao:'Progresso circular com valor central e referência explícita.'},
      {tipo:'meta-etapas', nome:'Trilha por etapas', descricao:'Sequência de estágios percorridos até a conclusão, útil para processos.'}
    ]
  },
  {
    id:'barras', nome:'Comparação por barras', icone:'bar_chart', nivel:'simples',
    modelos:[
      {tipo:'barras-capsula', nome:'Barras cápsula', descricao:'Barras horizontais elegantes com ênfase na comparação direta entre categorias.'},
      {tipo:'colunas-par', nome:'Colunas comparativas', descricao:'Colunas para duas séries bem separadas, com grade suave e leitura rápida.'},
      {tipo:'lollipop-rank', nome:'Lollipop ranqueado', descricao:'Ranking visual com hastes e pontos para reforçar a ordem das categorias.'}
    ]
  },
  {
    id:'linhas', nome:'Evolução temporal', icone:'show_chart', nivel:'elaborado',
    modelos:[
      {tipo:'linha-area', nome:'Linha com área suave', descricao:'Série principal destacada com preenchimento para reforçar tendência.'},
      {tipo:'linha-dupla', nome:'Linhas paralelas', descricao:'Comparação entre duas séries temporais na mesma escala.'},
      {tipo:'spark-resumo', nome:'Resumo com sparkline', descricao:'Valor principal com linha compacta para leitura instantânea da trajetória.'}
    ]
  },
  {
    id:'partes', nome:'Partes do todo', icone:'pie_chart', nivel:'simples',
    modelos:[
      {tipo:'rosca-central', nome:'Rosca central', descricao:'Participação do conjunto com total no centro e legenda sintética.'},
      {tipo:'barra-100', nome:'Barra 100%', descricao:'Composição percentual em uma única barra segmentada.'},
      {tipo:'waffle-20', nome:'Waffle 5×4', descricao:'Vinte células para comunicar proporções de forma amigável.'}
    ]
  },
  {
    id:'distribuicao', nome:'Distribuição estatística', icone:'functions', nivel:'elaborado',
    modelos:[
      {tipo:'histograma-card', nome:'Histograma compacto', descricao:'Distribuição em classes para observar concentração e dispersão.'},
      {tipo:'boxplot-card', nome:'Resumo de quartis', descricao:'Boxplot simplificado com mediana, extremos e faixa interquartil.'},
      {tipo:'dotplot-card', nome:'Nuvem de pontos', descricao:'Valores individuais distribuídos em uma única escala visual.'}
    ]
  },
  {
    id:'relacoes', nome:'Relações e correlação', icone:'hub', nivel:'elaborado',
    modelos:[
      {tipo:'scatter-card', nome:'Dispersão XY', descricao:'Dois eixos para identificar associação entre observado e referência.'},
      {tipo:'bubble-card', nome:'Bolhas proporcionais', descricao:'Comparação em plano com bolhas de tamanhos distintos.'},
      {tipo:'radial-spokes', nome:'Radar de eixos', descricao:'Múltiplas dimensões distribuídas em uma leitura radial.'}
    ]
  },
  {
    id:'hierarquia', nome:'Hierarquia e composição', icone:'account_tree', nivel:'elaborado',
    modelos:[
      {tipo:'treemap-card', nome:'Treemap modular', descricao:'Retângulos proporcionais organizados em faixas legíveis.'},
      {tipo:'sunburst-card', nome:'Anéis de composição', descricao:'Leitura de composição em camadas concêntricas.'},
      {tipo:'nest-card', nome:'Blocos aninhados', descricao:'Módulos encaixados para representar níveis ou subgrupos.'}
    ]
  },
  {
    id:'fluxo', nome:'Fluxos e percurso', icone:'route', nivel:'elaborado',
    modelos:[
      {tipo:'funnel-card', nome:'Funil de conversão', descricao:'Etapas sucessivas com queda de volume ao longo do percurso.'},
      {tipo:'sankey-card', nome:'Fluxo entre etapas', descricao:'Transições simplificadas entre origem e destino.'},
      {tipo:'timeline-card', nome:'Linha de marcos', descricao:'Percurso cronológico de eventos, entregas ou etapas.'}
    ]
  },
  {
    id:'operacional', nome:'Operacional e status', icone:'checklist', nivel:'simples',
    modelos:[
      {tipo:'status-grid', nome:'Grade de status', descricao:'Leitura rápida de itens concluídos, pendentes ou em atenção.'},
      {tipo:'bullet-list', nome:'Bullet de metas', descricao:'Vários bullets para comparar resultado, alvo e faixa esperada.'},
      {tipo:'heatmap-card', nome:'Heatmap de presença', descricao:'Matriz de intensidade para ciclos, dias ou faixas de atendimento.'}
    ]
  }
];

const esquemasPaleta = {
  creme:{nome:'Creme institucional', bg:'#FDF8F2', text:'#2A211A', muted:'#6E6256', border:'#D8CCBC', accent:'#A0191E', accentSoft:'#E5C8CB', accent2:'#EB5A23', track:'#EFE4D7', success:'#8D6B14'},
  vermelho:{nome:'Vermelho institucional', bg:'#F7E5E6', text:'#3F191B', muted:'#7D595B', border:'#D6BABC', accent:'#A0191E', accentSoft:'#E8C8CB', accent2:'#EB5A23', track:'#F0DBDD', success:'#7B5B12'},
  amarelo:{nome:'Amarelo suave', bg:'#FCF1CC', text:'#382D19', muted:'#78664A', border:'#DEC995', accent:'#A0191E', accentSoft:'#F2D8AE', accent2:'#EB5A23', track:'#F6E4B7', success:'#8D6B14'},
  laranja:{nome:'Laranja suave', bg:'#F8E7DD', text:'#41241C', muted:'#7A5C52', border:'#DFC1B2', accent:'#EB5A23', accentSoft:'#F3D1C3', accent2:'#A0191E', track:'#F4DBCF', success:'#986E18'},
  escuro:{nome:'Preto institucional', bg:'#1E1E1E', text:'#FAF0E1', muted:'#D0C2B1', border:'#49413A', accent:'#FAAA28', accentSoft:'#3A3127', accent2:'#EB5A23', track:'#2E2A27', success:'#F1C462'}
};

const exemplosBase = {
  categorias:['Formação','Monitoramento','Infraestrutura','Apoio','Pesquisa','Extensão'],
  valores:[42,28,57,34,49,63],
  referencias:[55,40,60,36,52,58],
  periodos:['Jan','Fev','Mar','Abr','Mai','Jun','Jul'],
  serieA:[22,28,31,29,37,41,46],
  serieB:[18,24,26,30,33,35,40]
};

function gerarDados(tipo){
  const c = exemplosBase.categorias;
  const v = exemplosBase.valores;
  const r = exemplosBase.referencias;
  const p = exemplosBase.periodos;
  const a = exemplosBase.serieA;
  const b = exemplosBase.serieB;
  switch(tipo){
    case 'kpi-total': return [{rotulo:'Visitantes atendidos', valor:842, meta:790}];
    case 'kpi-dual': return [{rotulo:'Atendimentos', valor:842, meta:790},{rotulo:'Encaminhamentos', valor:126, meta:118}];
    case 'kpi-triplo': return [{rotulo:'Cursos', valor:18, meta:0},{rotulo:'Participantes', valor:264, meta:0},{rotulo:'Territórios', valor:12, meta:0}];
    case 'meta-termometro': return [{rotulo:'Meta anual', valor:68, meta:100}];
    case 'meta-anel': return [{rotulo:'Cobertura', valor:186, meta:240}];
    case 'meta-etapas': return [
      {rotulo:'Diagnóstico', valor:1, meta:1},
      {rotulo:'Mobilização', valor:1, meta:1},
      {rotulo:'Oficinas', valor:1, meta:1},
      {rotulo:'Relatório', valor:0.6, meta:1},
      {rotulo:'Entrega final', valor:0.2, meta:1}
    ];
    case 'barras-capsula': return c.map((rotulo,i)=>({rotulo,valor:v[i],meta:r[i]}));
    case 'colunas-par': return c.slice(0,5).map((rotulo,i)=>({rotulo,valor:v[i],meta:r[i]}));
    case 'lollipop-rank': return c.map((rotulo,i)=>({rotulo,valor:v[i],meta:0}));
    case 'linha-area': return p.map((rotulo,i)=>({rotulo,valor:a[i],meta:0}));
    case 'linha-dupla': return p.map((rotulo,i)=>({rotulo,valor:a[i],meta:b[i]}));
    case 'spark-resumo': return p.map((rotulo,i)=>({rotulo,valor:a[i],meta:0}));
    case 'rosca-central': return c.slice(0,5).map((rotulo,i)=>({rotulo,valor:v[i],meta:0}));
    case 'barra-100': return c.slice(0,5).map((rotulo,i)=>({rotulo,valor:v[i],meta:0}));
    case 'waffle-20': return c.slice(0,4).map((rotulo,i)=>({rotulo,valor:[7,5,4,4][i],meta:0}));
    case 'histograma-card': return [{rotulo:'0–20',valor:3,meta:0},{rotulo:'21–40',valor:5,meta:0},{rotulo:'41–60',valor:9,meta:0},{rotulo:'61–80',valor:4,meta:0},{rotulo:'81–100',valor:2,meta:0}];
    case 'boxplot-card': return [{rotulo:'Mínimo',valor:18,meta:0},{rotulo:'Q1',valor:31,meta:0},{rotulo:'Mediana',valor:44,meta:0},{rotulo:'Q3',valor:58,meta:0},{rotulo:'Máximo',valor:76,meta:0}];
    case 'dotplot-card': return [18,21,24,27,31,33,36,40,44,47,52,58].map((x,i)=>({rotulo:'Obs. '+(i+1),valor:x,meta:0}));
    case 'scatter-card': return c.map((rotulo,i)=>({rotulo,valor:v[i],meta:r[i]}));
    case 'bubble-card': return c.slice(0,5).map((rotulo,i)=>({rotulo,valor:v[i],meta:r[i]}));
    case 'radial-spokes': return [{rotulo:'Acesso',valor:72,meta:100},{rotulo:'Formação',valor:64,meta:100},{rotulo:'Gestão',valor:55,meta:100},{rotulo:'Proteção',valor:82,meta:100},{rotulo:'Saúde',valor:68,meta:100},{rotulo:'Cultura',valor:74,meta:100}];
    case 'treemap-card': return c.slice(0,6).map((rotulo,i)=>({rotulo,valor:v[i],meta:0}));
    case 'sunburst-card': return [{rotulo:'Coordenação',valor:35,meta:0},{rotulo:'Campo',valor:28,meta:0},{rotulo:'Comunidade',valor:22,meta:0},{rotulo:'Parceiros',valor:15,meta:0}];
    case 'nest-card': return [{rotulo:'Programa',valor:100,meta:0},{rotulo:'Eixo 1',valor:42,meta:0},{rotulo:'Eixo 2',valor:33,meta:0},{rotulo:'Eixo 3',valor:25,meta:0}];
    case 'funnel-card': return [{rotulo:'Convite',valor:240,meta:0},{rotulo:'Inscrição',valor:198,meta:0},{rotulo:'Presença',valor:154,meta:0},{rotulo:'Conclusão',valor:122,meta:0}];
    case 'sankey-card': return [{rotulo:'Entrada',valor:100,meta:0},{rotulo:'Triagem',valor:76,meta:0},{rotulo:'Encaminhamento',valor:51,meta:0},{rotulo:'Retorno',valor:34,meta:0}];
    case 'timeline-card': return [{rotulo:'Diagnóstico',valor:1,meta:0},{rotulo:'Escuta',valor:2,meta:0},{rotulo:'Planejamento',valor:3,meta:0},{rotulo:'Execução',valor:4,meta:0},{rotulo:'Avaliação',valor:5,meta:0}];
    case 'status-grid': return [{rotulo:'Cadastro',valor:1,meta:1},{rotulo:'Validação',valor:1,meta:1},{rotulo:'Oficina',valor:0,meta:1},{rotulo:'Relato',valor:0.5,meta:1},{rotulo:'Fechamento',valor:0,meta:1},{rotulo:'Arquivo',valor:1,meta:1}];
    case 'bullet-list': return c.slice(0,5).map((rotulo,i)=>({rotulo,valor:v[i],meta:r[i]}));
    case 'heatmap-card': return [
      {rotulo:'Seg',valor:1,meta:3},{rotulo:'Ter',valor:2,meta:3},{rotulo:'Qua',valor:3,meta:3},{rotulo:'Qui',valor:2,meta:3},{rotulo:'Sex',valor:1,meta:3},
      {rotulo:'Sáb',valor:0,meta:3},{rotulo:'Dom',valor:1,meta:3}
    ];
    default: return c.map((rotulo,i)=>({rotulo,valor:v[i],meta:r[i]}));
  }
}

const modelos = familias.flatMap((familia, familiaIndex)=>familia.modelos.map((m, indice)=>({
  id: String(familiaIndex*3+indice+1).padStart(3,'0'),
  familia: familia.nome,
  familiaId: familia.id,
  icone: familia.icone,
  nivel: familia.nivel,
  tipo: m.tipo,
  nome: m.nome,
  descricao: m.descricao,
  titulo: `${m.nome} — ${familia.nome}`,
  dados: gerarDados(m.tipo),
  tema:'creme',
  layout:'vertical',
  largura:'medio'
})));
