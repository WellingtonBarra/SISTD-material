const familias = [
['Síntese','pin','simples',[
['total','Total absoluto','Número principal de uma população ou conjunto.'],['duplo','Dois totais','Dois valores relacionados apresentados lado a lado.'],['triplo','Três totais','Três resultados em uma única superfície.'],['diferenca','Diferença absoluta','Diferença entre valor atual e referência.'],['variacao','Variação percentual','Mudança relativa entre dois valores.'],['media','Média por grupo','Média aritmética dos valores informados.']]],
['Metas e progresso','track_changes','simples',[
['barra-meta','Barra de meta','Progresso de um valor em relação à meta.'],['anel-meta','Anel de progresso','Proporção atingida de uma meta.'],['segmentos','Progresso segmentado','Divisão do progresso em dez segmentos.'],['marcador','Régua com marcador','Posição do valor em uma escala até a meta.'],['saldo','Saldo restante','Quantidade que ainda falta para atingir a meta.'],['metas-multiplas','Metas múltiplas','Progresso individual de vários grupos.']]],
['Comparação','compare_arrows','simples',[
['barras-h','Barras horizontais','Comparação de magnitudes entre categorias.'],['barras-v','Colunas verticais','Comparação de magnitudes em colunas.'],['lollipop','Pirulitos','Comparação com pontos e hastes.'],['pontos','Faixa de pontos','Posição de cada categoria em uma escala comum.'],['pares','Barras pareadas','Comparação de dois valores por categoria.'],['divergente','Barras divergentes','Diferenças positivas e negativas em relação à referência.']]],
['Distribuição','pie_chart','simples',[
['pizza','Gráfico de setores','Participação de cada categoria no total.'],['rosca','Rosca de distribuição','Partes do todo com total no centro.'],['empilhada','Barra de composição','Participações em uma única barra horizontal.'],['waffle','Matriz percentual','Cem células representando proporções arredondadas.'],['treemap','Mapa de áreas','Retângulos com áreas proporcionais aos valores.'],['ranking-parte','Participações ordenadas','Categorias classificadas pela participação no total.']]],
['Evolução','show_chart','elaborado',[
['linha','Linha temporal','Evolução dos valores na ordem informada.'],['area','Área temporal','Evolução com área preenchida até a base zero.'],['spark','Minigráfico temporal','Valor final acompanhado de uma linha compacta.'],['degraus','Linha em degraus','Mudanças discretas entre períodos.'],['linhas-duplas','Duas séries temporais','Evolução simultânea de valores e referências.'],['acumulado','Série acumulada','Soma progressiva ao longo dos períodos.']]],
['Ranking e concentração','leaderboard','simples',[
['ranking','Ranking numerado','Lista ordenada por magnitude.'],['podio','Pódio comparativo','Três maiores categorias em colunas.'],['lider','Liderança','Maior categoria e sua distância para a segunda.'],['top3','Três maiores','Participação conjunta das três maiores categorias.'],['pareto','Pareto','Barras ordenadas e percentual acumulado.'],['concentracao','Concentração do maior grupo','Participação da maior categoria no conjunto.']]],
['Resultados e desvios','analytics','elaborado',[
['bullet','Bullet chart','Valor observado e marcador de referência.'],['delta-lista','Desvios por categoria','Diferenças absolutas entre observado e referência.'],['delta-pct','Desvios percentuais','Diferenças relativas por categoria.'],['dumbbell','Halteres comparativos','Distância entre observado e referência na mesma escala.'],['waterfall','Cascata de desvios','Contribuições sucessivas para a diferença total.'],['matriz-meta','Matriz de metas','Estado individual de atingimento de referências.']]],
['Estatística descritiva','functions','elaborado',[
['minmax','Intervalo observado','Menor, maior e média em uma escala.'],['mediana','Mediana','Valor central das observações ordenadas.'],['quartis','Distribuição em quartis','Caixa e extremos pelo método de interpolação linear.'],['histograma','Histograma','Frequência em cinco intervalos de igual largura.'],['dispersao','Dispersão bivariada','Pares de valores e referências em dois eixos.'],['desvio','Desvio padrão','Dispersão populacional ao redor da média.']]],
['Acompanhamento operacional','checklist','elaborado',[
['status','Quadro de situação','Categorias que atingiram ou não sua referência.'],['taxa','Taxa de atingimento','Percentual de categorias que atingiram a referência.'],['pendencias','Pendências por grupo','Diferença restante até as metas, sem valores negativos.'],['concluidos','Concluídos e restantes','Soma atingida limitada às metas e saldo restante.'],['cobertura','Cobertura global','Soma dos valores em relação à soma das referências.'],['prioridade','Prioridades de atendimento','Maiores saldos restantes ordenados.']]],
['Composições e painéis','dashboard','elaborado',[
['resumo','Painel de síntese','Total, média e maior valor em uma composição.'],['painel-meta','Painel de metas','Total, meta global e progresso.'],['painel-tendencia','Painel de evolução','Primeiro e último valor, diferença e linha temporal.'],['painel-distribuicao','Painel de distribuição','Rosca acompanhada de total e maior participação.'],['painel-comparacao','Painel de comparação','Totais observado e referência e barras pareadas.'],['painel-extremos','Painel de extremos','Mínimo, máximo, amplitude e faixa de valores.']]]
];
const estruturas=[
['cartao-lateral','Cartão com métrica lateral','Métrica e contexto separados em duas colunas.'],
['cabecalho-faixa','Cabeçalho em faixa','Título e identificação em faixa superior destacada.'],
['corpo-central','Composição centralizada','Valor e visualização organizados no eixo central.'],
['colunas-duplas','Duas colunas funcionais','Informação principal e visualização distribuídas lado a lado.'],
['lista-densa','Lista analítica','Categorias organizadas em linhas compactas para leitura rápida.'],
['tabela-dados','Tabela de indicadores','Conteúdo estruturado para comparação linha a linha.'],
['cartao-anotado','Cartão com marcador','Ênfase lateral para sinalizar o indicador e sua finalidade.'],
['topo-minimal','Cabeçalho minimalista','Identificação reduzida e maior área para os dados.'],
['painel-grade','Painel em grade','Conteúdo distribuído em células com hierarquia própria.'],
['linha-temporal','Trilho temporal','Leitura sequencial com eixo visual vertical.'],
['faixa-inferior','Resumo inferior','Dados principais acompanhados por uma faixa de contexto.'],
['grafico-amplo','Visualização ampliada','Área de visualização priorizada sobre os metadados.'],
['resumo-superior','Resumo em primeiro plano','Corpo analítico antecede a identificação do componente.'],
['indicador-invertido','Identificação invertida','Ícone e título em lados opostos para equilibrar a composição.'],
['marcador-vertical','Indicador vertical','Hierarquia marcada por trilho vertical de destaque.'],
['bloco-numerico','Bloco numérico','Valores recebem maior peso visual e agrupamento.'],
['secoes-divididas','Seções divididas','Separação visual entre blocos de informação.'],
['lista-alternada','Linhas alternadas','Categorias organizadas em faixas para leitura cruzada.'],
['painel-com-legenda','Painel com legenda aberta','Dados e referências permanecem visíveis simultaneamente.'],
['relatorio-executivo','Resumo executivo','Identificação, resultado e dados de apoio em sequência editorial.']
];
const modelos=familias.flatMap(([grupo,icone,nivel,tipos])=>tipos.flatMap(([tipo,nome,descricao])=>estruturas.map((e,i)=>({tipo,nome:`${e[1]} · ${nome}`,descricao:`${e[2]} ${descricao}`,grupo,icone,nivel,estrutura:e[0],variante:e[1],estruturaDescricao:e[2],indice:i})))).map((m,i)=>({...m,id:String(i+1).padStart(4,'0')}));
const exemplo = m => {
 const temporal=m.grupo==='Evolução'||m.tipo==='painel-tendencia';
 const contextos={
 'Síntese':{rotulos:['Comunidades','Aldeias','Territórios','Famílias','Agentes'],valores:[18,42,12,860,27],metas:[20,45,15,900,30]},
 'Metas e progresso':{rotulos:['Diagnósticos','Planos de ação','Visitas técnicas','Ações concluídas','Áreas acompanhadas'],valores:[18,32,24,41,15],metas:[24,40,30,50,20]},
 'Comparação':{rotulos:['Norte','Sul','Leste','Oeste','Central'],valores:[48,32,65,24,52],metas:[60,45,70,35,50]},
 'Distribuição':{rotulos:['Agricultura','Extrativismo','Pesca','Conservação','Outros usos'],valores:[28,22,18,24,8],metas:[100,100,100,100,100]},
 'Evolução':{rotulos:['Jan','Fev','Mar','Abr','Mai'],valores:[24,32,48,45,65],metas:[30,35,45,50,60]},
 'Ranking e concentração':{rotulos:['Território Arapiuns','Território Tapajós','Território Xingu','Território Baixo Amazonas','Território Tocantins'],valores:[86,72,61,43,29],metas:[80,70,65,50,40]},
 'Resultados e desvios':{rotulos:['Regularização','Proteção territorial','Monitoramento','Formação','Infraestrutura'],valores:[72,58,84,46,63],metas:[80,70,75,60,70]},
 'Estatística descritiva':{rotulos:['Comunidade 1','Comunidade 2','Comunidade 3','Comunidade 4','Comunidade 5'],valores:[12,18,24,31,45],metas:[10,20,20,30,40]},
 'Acompanhamento operacional':{rotulos:['Solicitações','Em análise','Em execução','Concluídas','Aguardando retorno'],valores:[34,18,26,42,11],metas:[40,20,30,45,15]},
 'Composições e painéis':{rotulos:['Comunidades','Ações','Ocorrências','Formações','Projetos'],valores:[38,54,22,31,17],metas:[45,60,30,40,25]}
 };
 const ctx=contextos[m.grupo]||contextos['Síntese'];
 return {titulo:m.nome,descricao:'Dados fictícios contextualizados para experimentação. Substitua-os pelos dados oficiais do módulo.',unidade:'',dados:ctx.valores.map((valor,i)=>({rotulo:temporal?ctx.rotulos[i]:ctx.rotulos[i],valor,meta:ctx.metas[i]})),tema:'claro',layout:'vertical',largura:'medio',corDestaque:'#A0191E',cores:['#A0191E','#D58D1C','#EB5A23','#765552','#B9787A','#1E1E1E']};
};
