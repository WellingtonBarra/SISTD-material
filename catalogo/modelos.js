const familias = [
  [
    "Barras e colunas",
    "bar_chart"
  ],
  [
    "Linhas e séries temporais",
    "show_chart"
  ],
  [
    "Áreas e superfícies",
    "area_chart"
  ],
  [
    "Pontos e relações",
    "scatter_plot"
  ],
  [
    "Distribuições estatísticas",
    "query_stats"
  ],
  [
    "Setores e formas circulares",
    "pie_chart"
  ],
  [
    "Hierarquias e composição",
    "account_tree"
  ],
  [
    "Fluxos e conexões",
    "conversion_path"
  ],
  [
    "Decisão e análise de cenários",
    "insights"
  ],
  [
    "Matrizes e calor",
    "grid_on"
  ],
  [
    "Metas e desempenho",
    "track_changes"
  ],
  [
    "Intervalos e variações",
    "ssid_chart"
  ],
  [
    "Rankings e concentração",
    "leaderboard"
  ],
  [
    "Calendários e tempo",
    "calendar_month"
  ],
  [
    "Redes e relações",
    "hub"
  ],
  [
    "Proporções e estruturas",
    "donut_large"
  ],
  [
    "Movimento e transição",
    "trending_up"
  ],
  [
    "Comparação multivariada",
    "tune"
  ],
  [
    "Indicadores operacionais",
    "monitoring"
  ],
  [
    "Cartografia e análise espacial",
    "map"
  ]
];
const modos = [
  {
    "id": "categorico",
    "nome": "por categoria",
    "descricao": "compara categorias independentes usando a mesma escala."
  },
  {
    "id": "temporal",
    "nome": "ao longo do tempo",
    "descricao": "organiza as observações em sequência temporal."
  },
  {
    "id": "percentual",
    "nome": "em participação percentual",
    "descricao": "converte os valores em participação relativa do conjunto."
  },
  {
    "id": "meta",
    "nome": "em relação à meta",
    "descricao": "relaciona cada valor observado à sua referência."
  },
  {
    "id": "diferenca",
    "nome": "por diferença",
    "descricao": "evidencia a distância entre valor observado e referência."
  },
  {
    "id": "acumulado",
    "nome": "em acumulação progressiva",
    "descricao": "apresenta a contribuição acumulada das observações."
  },
  {
    "id": "ranking",
    "nome": "em ordem de classificação",
    "descricao": "ordena as categorias pela magnitude observada."
  },
  {
    "id": "intervalo",
    "nome": "por intervalo e amplitude",
    "descricao": "destaca limites, amplitude e posição das observações."
  },
  {
    "id": "relacao",
    "nome": "por relação entre variáveis",
    "descricao": "compara duas dimensões numéricas para revelar associação."
  },
  {
    "id": "composicao",
    "nome": "por composição do conjunto",
    "descricao": "mostra como partes ou grupos formam um total."
  }
];
const tipos = [
  [
    "Barras e colunas",
    [
      [
        "barra-simples",
        "Barras horizontais",
        "bar",
        "Compara magnitudes por categoria em barras horizontais."
      ],
      [
        "coluna-simples",
        "Colunas verticais",
        "column",
        "Compara magnitudes em colunas verticais."
      ],
      [
        "barras-agrupadas",
        "Barras agrupadas",
        "groupedbar",
        "Compara duas séries lado a lado em cada categoria."
      ],
      [
        "colunas-agrupadas",
        "Colunas agrupadas",
        "groupedcolumn",
        "Compara séries em conjuntos de colunas."
      ],
      [
        "barras-empilhadas",
        "Barras empilhadas",
        "stackedbar",
        "Mostra contribuição e total por categoria."
      ],
      [
        "colunas-empilhadas",
        "Colunas empilhadas",
        "stackedcolumn",
        "Empilha contribuições em colunas por categoria."
      ]
    ]
  ],
  [
    "Linhas e séries temporais",
    [
      [
        "linha-basica",
        "Gráfico de linhas",
        "line",
        "Mostra a trajetória de uma série ao longo de períodos."
      ],
      [
        "linha-multiplas",
        "Linhas múltiplas",
        "multiline",
        "Compara trajetórias de séries simultâneas."
      ],
      [
        "linha-degraus",
        "Linha em degraus",
        "step",
        "Representa mudanças discretas entre períodos."
      ],
      [
        "linha-suavizada",
        "Linha suavizada",
        "smoothline",
        "Evidencia a tendência sem ocultar os pontos observados."
      ],
      [
        "slopegraph",
        "Slopegraph",
        "slope",
        "Compara posições entre dois momentos."
      ],
      [
        "bump-chart",
        "Bump chart",
        "bump",
        "Mostra mudanças de posição no ranking ao longo do tempo."
      ]
    ]
  ],
  [
    "Áreas e superfícies",
    [
      [
        "area-simples",
        "Gráfico de área",
        "area",
        "Mostra magnitude e evolução com preenchimento até a base."
      ],
      [
        "area-empilhada",
        "Área empilhada",
        "stackedarea",
        "Apresenta a contribuição acumulada de várias séries."
      ],
      [
        "area-100",
        "Área 100% empilhada",
        "percentarea",
        "Compara participação relativa ao longo do tempo."
      ],
      [
        "streamgraph",
        "Streamgraph",
        "stream",
        "Mostra mudanças de composição com áreas fluidas em torno de um eixo central."
      ],
      [
        "arearange",
        "Área de intervalo",
        "arearange",
        "Preenche a faixa entre limites inferiores e superiores."
      ],
      [
        "areaplot",
        "Área polar",
        "polararea",
        "Compara magnitudes em setores angulares."
      ]
    ]
  ],
  [
    "Pontos e relações",
    [
      [
        "dispersao",
        "Dispersão cartesiana",
        "scatter",
        "Mostra relação entre duas variáveis numéricas."
      ],
      [
        "bolhas",
        "Gráfico de bolhas",
        "bubble",
        "Acrescenta uma terceira dimensão pelo tamanho dos pontos."
      ],
      [
        "bolhas-empacotadas",
        "Bolhas empacotadas",
        "packedbubble",
        "Agrupa círculos sem sobreposição para comparar magnitudes."
      ],
      [
        "dot-plot",
        "Dot plot",
        "dot",
        "Compara valores com pontos em uma escala comum."
      ],
      [
        "strip-plot",
        "Strip plot",
        "strip",
        "Mostra observações individuais distribuídas em faixas."
      ],
      [
        "beeswarm",
        "Beeswarm plot",
        "beeswarm",
        "Distribui pontos sem sobreposição para revelar densidade."
      ]
    ]
  ],
  [
    "Distribuições estatísticas",
    [
      [
        "histograma",
        "Histograma",
        "histogram",
        "Agrupa observações em intervalos de frequência."
      ],
      [
        "densidade",
        "Curva de densidade",
        "density",
        "Estima a distribuição contínua de uma variável."
      ],
      [
        "boxplot",
        "Box plot",
        "box",
        "Resume mediana, quartis e extremos."
      ],
      [
        "boxenplot",
        "Boxen plot",
        "boxen",
        "Detalha quantis para distribuições com muitas observações."
      ],
      [
        "violin",
        "Violin plot",
        "violin",
        "Combina densidade e resumo de distribuição."
      ],
      [
        "half-violin",
        "Half violin",
        "halfviolin",
        "Mostra metade da densidade para comparação compacta."
      ]
    ]
  ],
  [
    "Setores e formas circulares",
    [
      [
        "pizza",
        "Gráfico de pizza",
        "pie",
        "Mostra partes proporcionais de um total."
      ],
      [
        "rosca",
        "Gráfico de rosca",
        "donut",
        "Mostra composição com espaço central para síntese."
      ],
      [
        "pizza-explodida",
        "Pizza destacada",
        "explodedpie",
        "Destaca uma categoria sem alterar a proporção dos setores."
      ],
      [
        "pizza-aninhada",
        "Pizza multinível",
        "nestedpie",
        "Representa níveis hierárquicos em anéis de setores."
      ],
      [
        "sunburst",
        "Sunburst",
        "sunburst",
        "Mostra hierarquias por anéis concêntricos."
      ],
      [
        "rose",
        "Diagrama de rosa",
        "rose",
        "Compara magnitudes por ângulo e raio."
      ]
    ]
  ],
  [
    "Hierarquias e composição",
    [
      [
        "treemap",
        "Treemap",
        "treemap",
        "Usa áreas retangulares proporcionais em uma hierarquia."
      ],
      [
        "icicle",
        "Icicle plot",
        "icicle",
        "Mostra níveis hierárquicos em faixas retangulares."
      ],
      [
        "partition",
        "Partição hierárquica",
        "partition",
        "Divide uma área por níveis e proporções."
      ],
      [
        "circlepacking",
        "Circle packing",
        "circlepacking",
        "Representa hierarquias por círculos contidos."
      ],
      [
        "dendrogram",
        "Dendrograma",
        "dendrogram",
        "Mostra agrupamentos em uma árvore de junções."
      ],
      [
        "cluster-tree",
        "Árvore de agrupamento",
        "clustertree",
        "Organiza elementos segundo similaridade."
      ]
    ]
  ],
  [
    "Fluxos e conexões",
    [
      [
        "sankey",
        "Diagrama de Sankey",
        "sankey",
        "Representa fluxos cuja largura é proporcional à quantidade."
      ],
      [
        "alluvial",
        "Diagrama alluvial",
        "alluvial",
        "Mostra transições entre categorias em etapas."
      ],
      [
        "parallel-sets",
        "Parallel sets",
        "parallelsets",
        "Mostra associações entre categorias por faixas."
      ],
      [
        "chord",
        "Diagrama de cordas",
        "chord",
        "Mostra relações entre grupos em arcos conectados."
      ],
      [
        "dependency-wheel",
        "Roda de dependências",
        "dependency",
        "Representa dependências em uma estrutura circular."
      ],
      [
        "network-force",
        "Rede por força",
        "network",
        "Distribui nós e conexões por forças de atração."
      ]
    ]
  ],
  [
    "Matrizes e calor",
    [
      [
        "heatmap",
        "Mapa de calor",
        "heatmap",
        "Codifica valores em células de uma matriz."
      ],
      [
        "calendar-heatmap",
        "Calendário de calor",
        "calendarheat",
        "Mostra intensidade por dia em uma grade de calendário."
      ],
      [
        "correlation-matrix",
        "Matriz de correlação",
        "corrmatrix",
        "Mostra intensidade e direção de correlações."
      ],
      [
        "cluster-heatmap",
        "Heatmap agrupado",
        "clusterheat",
        "Ordena linhas e colunas por similaridade."
      ],
      [
        "waffle",
        "Waffle chart",
        "waffle",
        "Representa proporções em uma grade de unidades."
      ],
      [
        "unit-chart",
        "Pictograma de unidades",
        "unit",
        "Usa símbolos repetidos para representar quantidades."
      ]
    ]
  ],
  [
    "Metas e desempenho",
    [
      [
        "progress-ring",
        "Anel de progresso",
        "progressring",
        "Mostra avanço percentual em relação a uma meta."
      ],
      [
        "progress-bar",
        "Barra de progresso",
        "progressbar",
        "Mostra avanço linear e saldo restante."
      ],
      [
        "progress-steps",
        "Progresso por etapas",
        "progresssteps",
        "Mostra etapas concluídas e etapas restantes."
      ],
      [
        "thermometer",
        "Termômetro de meta",
        "thermo",
        "Mostra o nível atingido em uma escala vertical."
      ],
      [
        "bullet-multi",
        "Bullet múltiplo",
        "bulletmulti",
        "Compara realizado e meta em várias linhas."
      ],
      [
        "target-plot",
        "Alvo de desempenho",
        "target",
        "Mostra distância entre resultado e faixas de referência."
      ]
    ]
  ],
  [
    "Intervalos e variações",
    [
      [
        "waterfall",
        "Cascata",
        "waterfall",
        "Explica como parcelas positivas e negativas formam um resultado."
      ],
      [
        "bridge",
        "Gráfico ponte",
        "bridge",
        "Conecta valor inicial, variações e valor final."
      ],
      [
        "range-column",
        "Coluna de intervalo",
        "rangecolumn",
        "Mostra limite inferior e superior em colunas."
      ],
      [
        "floating-bar",
        "Barra de intervalo",
        "rangebar",
        "Representa amplitudes por categoria."
      ],
      [
        "dumbbell",
        "Dumbbell plot",
        "dumbbell",
        "Compara dois valores ligados por uma haste."
      ],
      [
        "connected-dot",
        "Pontos conectados",
        "connectdot",
        "Destaca deslocamentos entre dois valores."
      ]
    ]
  ],
  [
    "Rankings e concentração",
    [
      [
        "lollipop-rank",
        "Ranking lollipop",
        "lollipop",
        "Ordena categorias por magnitude com pontos e hastes."
      ],
      [
        "rank-heatmap",
        "Heatmap de posições",
        "rankheat",
        "Compara posições de grupos em uma matriz de períodos."
      ],
      [
        "pareto",
        "Pareto",
        "pareto",
        "Ordena categorias e apresenta participação acumulada."
      ],
      [
        "rank-table",
        "Tabela ranqueada",
        "ranktable",
        "Apresenta posição, valor e diferença entre categorias."
      ],
      [
        "top-bottom",
        "Maiores e menores",
        "topbottom",
        "Destaca extremos superiores e inferiores."
      ],
      [
        "pyramid-rank",
        "Pirâmide de ranking",
        "pyramidrank",
        "Distribui posições em uma estrutura piramidal."
      ]
    ]
  ],
  [
    "Calendários e tempo",
    [
      [
        "timeline",
        "Linha do tempo",
        "timeline",
        "Posiciona eventos em uma escala temporal."
      ],
      [
        "gantt",
        "Gantt",
        "gantt",
        "Mostra duração e sobreposição de atividades."
      ],
      [
        "calendar-month",
        "Calendário mensal",
        "calendar",
        "Mostra distribuição de registros por dia do mês."
      ],
      [
        "calendar-year",
        "Calendário anual",
        "yearcalendar",
        "Compara padrões ao longo de semanas e meses."
      ],
      [
        "spiral-time",
        "Espiral temporal",
        "spiral",
        "Mostra ciclos e recorrências em uma espiral."
      ],
      [
        "radial-timeline",
        "Linha do tempo radial",
        "radialtimeline",
        "Distribui eventos ao redor de um ciclo."
      ]
    ]
  ],
  [
    "Redes e relações",
    [
      [
        "node-link",
        "Nós e ligações",
        "networkforce",
        "Mostra entidades e suas conexões em uma rede de forças."
      ],
      [
        "ego-network",
        "Rede egocêntrica",
        "ego",
        "Destaca um nó e suas relações diretas."
      ],
      [
        "tree-network",
        "Rede em árvore",
        "treeh",
        "Organiza conexões hierárquicas."
      ],
      [
        "radial-network",
        "Rede radial",
        "radialnetwork",
        "Distribui nós em torno de um centro."
      ],
      [
        "bipartite",
        "Rede bipartida",
        "bipartite",
        "Relaciona dois conjuntos distintos de entidades."
      ],
      [
        "matrix-relation",
        "Matriz de relações",
        "matrixnetwork",
        "Codifica conexões em linhas e colunas."
      ]
    ]
  ],
  [
    "Proporções e estruturas",
    [
      [
        "pictogram",
        "Pictograma",
        "pictogram",
        "Usa ícones repetidos para representar quantidades."
      ],
      [
        "waffle-percent",
        "Grade percentual",
        "wafflepercent",
        "Mostra proporções em unidades iguais organizadas em grade."
      ],
      [
        "unit-grid",
        "Grade de unidades",
        "unitgrid",
        "Cada marca representa uma unidade individual em uma grade."
      ],
      [
        "packed-circles",
        "Símbolos proporcionais",
        "proportionalsymbol",
        "Compara magnitudes por áreas de símbolos em uma distribuição."
      ],
      [
        "square-pie",
        "Pizza quadrada",
        "squarepie",
        "Divide um quadrado em parcelas proporcionais."
      ],
      [
        "binary-tree",
        "Árvore binária",
        "binarytree",
        "Representa decisões ou classificações binárias."
      ]
    ]
  ],
  [
    "Movimento e transição",
    [
      [
        "sankey-transition",
        "Fluxo entre estados",
        "flowmaptransition",
        "Mostra transferência de volume entre estados de origem e destino."
      ],
      [
        "alluvial-transition",
        "Matriz de transições",
        "transitionheat",
        "Compara frequência de mudança entre estados em uma matriz."
      ],
      [
        "state-transition",
        "Matriz de transição",
        "transition",
        "Mostra mudança de estado entre períodos."
      ],
      [
        "chord-transition",
        "Rede radial de transições",
        "radialtransition",
        "Mostra transferências entre grupos em uma estrutura radial."
      ],
      [
        "flow-ribbon",
        "Faixas de fluxo",
        "ribbon",
        "Representa volume por faixas conectadas."
      ],
      [
        "sequence-sunburst",
        "Sequência temporal radial",
        "sequence",
        "Mostra etapas sucessivas em uma sequência temporal circular."
      ]
    ]
  ],
  [
    "Comparação multivariada",
    [
      [
        "radar-multi",
        "Radar multissérie",
        "radar",
        "Compara perfis de diferentes grupos em várias dimensões."
      ],
      [
        "parallel-coordinates",
        "Coordenadas paralelas",
        "parallel",
        "Mostra observações em vários eixos numéricos."
      ],
      [
        "andrews-curves",
        "Curvas de Andrews",
        "andrews",
        "Projeta observações multivariadas em curvas."
      ],
      [
        "heatmap-multi",
        "Matriz multivariada de bolhas",
        "matrixbubble",
        "Compara magnitudes de múltiplas variáveis por círculos em uma matriz."
      ],
      [
        "scatter-matrix-multi",
        "Matriz de relações",
        "scattermatrix",
        "Mostra relações entre pares de variáveis."
      ],
      [
        "profile-plot",
        "Perfil multivariado",
        "profile",
        "Compara perfis de grupos ao longo de dimensões."
      ]
    ]
  ],
  [
    "Indicadores operacionais",
    [
      [
        "status-board",
        "Quadro de status",
        "status",
        "Resume estados operacionais por categoria."
      ],
      [
        "traffic-light",
        "Semáforo de desempenho",
        "traffic",
        "Classifica resultados em faixas de situação."
      ],
      [
        "bullet-dashboard",
        "Painel de metas por faixas",
        "bulletdashboard",
        "Compara resultados e metas com faixas de desempenho em vários indicadores."
      ],
      [
        "kpi-scorecard",
        "Scorecard",
        "scorecard",
        "Agrupa indicadores com valor, meta e situação."
      ],
      [
        "progress-matrix",
        "Matriz de progresso",
        "statusmatrix",
        "Compara conclusão de atividades por grupo."
      ],
      [
        "capacity-gauge",
        "Medidor de capacidade",
        "gauge",
        "Mostra utilização em relação à capacidade total."
      ]
    ]
  ],
  [
    "Cartografia e análise espacial",
    [
      [
        "choropleth",
        "Mapa coroplético",
        "choropleth",
        "Representa a intensidade de um indicador por unidade territorial."
      ],
      [
        "symbol-map",
        "Mapa de símbolos proporcionais",
        "symbolmap",
        "Compara magnitudes por símbolos posicionados no território."
      ],
      [
        "cartogram",
        "Cartograma",
        "cartogram",
        "Redimensiona unidades territoriais conforme a magnitude de uma variável."
      ],
      [
        "hex-map",
        "Mapa hexagonal",
        "hexmap",
        "Organiza unidades territoriais em células hexagonais comparáveis."
      ],
      [
        "tile-map",
        "Mapa em blocos",
        "tilemap",
        "Representa regiões em uma grade regular para facilitar a comparação."
      ],
      [
        "density-map",
        "Mapa de densidade espacial",
        "densitymap",
        "Mostra concentração espacial de registros em uma área."
      ]
    ]
  ],
  [
    "Decisão e análise de cenários",
    [
      [
        "decision-tree",
        "Árvore de decisão",
        "decisiontree",
        "Compara caminhos possíveis a partir de condições e resultados."
      ],
      [
        "scenario-matrix",
        "Matriz de cenários",
        "scenariomatrix",
        "Compara cenários por duas dimensões de decisão."
      ],
      [
        "sensitivity-tornado",
        "Tornado de sensibilidade",
        "tornado",
        "Ordena variáveis pelo impacto sobre um resultado."
      ],
      [
        "sensitivity-spider",
        "Sensibilidade em aranha",
        "sensspider",
        "Mostra a resposta do resultado a mudanças em parâmetros."
      ],
      [
        "quadrant-priority",
        "Quadrantes de decisão",
        "quadrant",
        "Posiciona alternativas por impacto e esforço."
      ],
      [
        "tradeoff-frontier",
        "Fronteira de Pareto",
        "frontier",
        "Mostra alternativas não dominadas entre objetivos conflitantes."
      ]
    ]
  ]
];
const baseTipos = tipos.flatMap(([grupo,lista])=>lista.map(([id,nome,kind,descricao])=>({id,nome,kind,descricao,grupo})));
const modelos = baseTipos.flatMap((t,idx)=>modos.map((modo,j)=>({id:String(idx*10+j+1).padStart(4,'0'),tipo:t.id,nome:t.nome+(baseTipos.filter(x=>x.nome===t.nome).length>1?' ('+t.grupo+')':'')+' — '+modo.nome,descricao:t.descricao+' '+modo.descricao,grupo:t.grupo,kind:t.kind,modo:modo.id,modoNome:modo.nome,nivel:['bar','column','pie','donut','line','area','histogram','waffle','progressring','progressbar','timeline','heatmap','scatter','radar'].includes(t.kind)?'simples':'elaborado',indice:idx*10+j,icone:familias.find(f=>f[0]===t.grupo)?.[1]||'monitoring'})));
const exemplo = m => {
const conjuntos = {
'Barras e colunas':['Formação','Monitoramento','Infraestrutura','Apoio','Logística','Pesquisa','Extensão','Gestão'],
'Linhas e séries temporais':['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago'],
'Áreas e superfícies':['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago'],
'Pontos e relações':['Comunidade A','Comunidade B','Comunidade C','Comunidade D','Comunidade E','Comunidade F','Comunidade G','Comunidade H'],
'Distribuições estatísticas':['Obs. 01','Obs. 02','Obs. 03','Obs. 04','Obs. 05','Obs. 06','Obs. 07','Obs. 08'],
'Setores e formas circulares':['Educação','Saúde','Território','Infraestrutura','Apoio','Outros','Cultura','Ambiente'],
'Hierarquias e composição':['Coordenação','Formação','Campo','Comunidade','Equipe A','Equipe B','Equipe C','Equipe D'],
'Fluxos e conexões':['Solicitação','Triagem','Análise','Aprovação','Execução','Validação','Conclusão','Retorno'],
'Matrizes e calor':['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo','Feriado'],
'Metas e desempenho':['Meta 01','Meta 02','Meta 03','Meta 04','Meta 05','Meta 06','Meta 07','Meta 08'],
'Intervalos e variações':['Planejado','Realizado','Revisão','Ajuste','Etapa A','Etapa B','Etapa C','Etapa D'],
'Rankings e concentração':['1º grupo','2º grupo','3º grupo','4º grupo','5º grupo','6º grupo','7º grupo','8º grupo'],
'Calendários e tempo':['01','02','03','04','05','06','07','08'],
'Redes e relações':['Nó A','Nó B','Nó C','Nó D','Nó E','Nó F','Nó G','Nó H'],
'Proporções e estruturas':['Grupo A','Grupo B','Grupo C','Grupo D','Grupo E','Grupo F','Grupo G','Grupo H'],
'Movimento e transição':['Origem A','Origem B','Origem C','Origem D','Destino A','Destino B','Destino C','Destino D'],
'Comparação multivariada':['Acesso','Participação','Cobertura','Frequência','Permanência','Alcance','Retorno','Resultado'],
'Indicadores operacionais':['Atendimento','Prazo','Capacidade','Equipe','Pendências','Concluídos','Retorno','Qualidade'],
'Cartografia e análise espacial':['Território A','Território B','Território C','Território D','Região E','Região F','Região G','Região H'],
'Decisão e análise de cenários':['Cenário base','Cenário A','Cenário B','Cenário C','Alternativa 1','Alternativa 2','Alternativa 3','Alternativa 4']
};
const categorias=conjuntos[m.grupo]||conjuntos['Barras e colunas'];
const periodos=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago'];
const usarTempo=['temporal','acumulado'].includes(m.modo)||['Linhas e séries temporais','Áreas e superfícies','Calendários e tempo'].includes(m.grupo);
const valores=[48,32,65,24,52,39,71,45];
const refs=[60,45,70,35,50,55,80,50];
return {titulo:m.nome,descricao:'Dados ilustrativos para experimentação. Substitua-os por registros reais.',unidade:'registros',dados:valores.map((valor,i)=>({rotulo:usarTempo?periodos[i]:categorias[i],valor,meta:refs[i]})),cor:'creme',layout:'vertical',largura:'medio'};
};
