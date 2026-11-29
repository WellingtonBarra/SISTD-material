
const modulos = [
    {
        id: "01",
        nome: "Componentes visuais I",
        icone: "palette",
        descricao: "Conheça os elementos fundamentais que constituem a identidade visual do SISTID.",
        subtemas: [
            {
                nome: "Logotipo",
                arquivo: "01-logotipo.html",
                icone: "branding_watermark",
                descricao: "Versões oficiais, aplicações e preservação da identidade institucional."
            },
            {
                nome: "Paleta de cores",
                arquivo: "02-paleta.html",
                icone: "palette",
                descricao: "Cores institucionais, combinações e variações tonais."
            },
            {
                nome: "Tipografia",
                arquivo: "03-tipografia.html",
                icone: "text_fields",
                descricao: "Google Sans e os pesos tipográficos permitidos."
            },
            {
                nome: "Iconografia",
                arquivo: "04-iconografia.html",
                icone: "interests",
                descricao: "Pesquisa, seleção e utilização dos Material Symbols."
            },
            {
                nome: "Animações",
                arquivo: "05-animacoes.html",
                icone: "animation",
                descricao: "Transições funcionais e possibilidades de movimentação."
            }
        ]
    },
    {
        id: "02",
        nome: "Layout",
        icone: "web",
        descricao: "Compreenda a estrutura permanente da interface e a distribuição de suas principais regiões.",
        subtemas: [
            {
                nome: "Estrutura fundamental",
                arquivo: "01-estrutura.html",
                icone: "space_dashboard",
                descricao: "Divisão entre menu lateral, cabeçalho e área de conteúdo."
            },
            {
                nome: "Distribuição cromática",
                arquivo: "02-cores.html",
                icone: "format_color_fill",
                descricao: "Aplicação das cores institucionais em cada região."
            },
            {
                nome: "Dimensões e margens",
                arquivo: "03-dimensoes.html",
                icone: "straighten",
                descricao: "Proporções, limites e dimensões fundamentais."
            },
            {
                nome: "Comportamento e rolagem",
                arquivo: "04-comportamento.html",
                icone: "swap_vert",
                descricao: "Posicionamento, movimentação independente e adaptação da estrutura."
            }
        ]
    },
    {
        id: "03",
        nome: "Menu lateral",
        icone: "left_panel_open",
        descricao: "Aprenda a organizar a identificação do usuário e os elementos de navegação principal.",
        subtemas: [
            {
                nome: "Organização e dimensões",
                arquivo: "01-organizacao.html",
                icone: "view_sidebar",
                descricao: "Disposição vertical, margens e espaçamentos."
            },
            {
                nome: "Logotipo e perfil",
                arquivo: "02-identificacao.html",
                icone: "account_circle",
                descricao: "Identidade institucional e identificação do usuário."
            },
            {
                nome: "Atalhos de navegação",
                arquivo: "03-atalhos.html",
                icone: "list",
                descricao: "Composição, símbolos e identificação dos destinos."
            },
            {
                nome: "Estados e subpáginas",
                arquivo: "04-selecao.html",
                icone: "expand_circle_down",
                descricao: "Seleção, expansão e recolhimento de opções."
            },
            {
                nome: "Encerramento e rodapé",
                arquivo: "05-rodape.html",
                icone: "logout",
                descricao: "Saída da conta e espaço reservado às informações institucionais."
            },
            {
                nome: "Menu em dispositivos móveis",
                arquivo: "06-mobile.html",
                icone: "smartphone",
                descricao: "Abertura, fechamento e comportamento em telas menores."
            }
        ]
    },
    {
        id: "04",
        nome: "Cabeçalho",
        icone: "top_panel_open",
        descricao: "Conheça a organização dos controles gerais e das informações de localização da interface.",
        subtemas: [
            {
                nome: "Organização e dimensões",
                arquivo: "01-organizacao.html",
                icone: "view_day",
                descricao: "Distribuição dos elementos e espaçamentos internos."
            },
            {
                nome: "Indicador de localização",
                arquivo: "02-localizacao.html",
                icone: "text_fields",
                descricao: "Identificação textual da página e de suas subpáginas."
            },
            {
                nome: "Notificações",
                arquivo: "03-notificacoes.html",
                icone: "notifications",
                descricao: "Representação visual do acesso às notificações."
            },
            {
                nome: "Perfil e opções",
                arquivo: "04-perfil.html",
                icone: "manage_accounts",
                descricao: "Avatar, nome, função e acesso às opções adicionais."
            },
            {
                nome: "Adaptação mobile",
                arquivo: "05-mobile.html",
                icone: "devices",
                descricao: "Compactação dos componentes em dispositivos móveis."
            }
        ]
    },
    {
        id: "05",
        nome: "Componentes visuais II",
        icone: "monitoring",
        descricao: "Explore a hierarquia das informações, as superfícies e as possibilidades de representação visual dos dados.",
        subtemas: [
            {
                nome: "Hierarquia visual",
                arquivo: "01-hierarquia.html",
                icone: "format_size",
                descricao: "Níveis tipográficos, importância e distribuição dos textos."
            },
            {
                nome: "Hierarquia cromática e espaçamento",
                arquivo: "02-espacamento.html",
                icone: "format_line_spacing",
                descricao: "Relações entre tamanho, cor, proximidade e organização."
            },
            {
                nome: "Notificações temporárias",
                arquivo: "03-toast.html",
                icone: "chat_bubble",
                descricao: "Comunicação de acontecimentos por meio de notificações Toast."
            },
            {
                nome: "Caixas de informação",
                arquivo: "04-caixas.html",
                icone: "crop_square",
                descricao: "Superfícies padronizadas, contornos e simplicidade visual."
            },
            {
                nome: "Regra de composição 70/20/10",
                arquivo: "05-composicao.html",
                icone: "donut_large",
                descricao: "Equilíbrio entre padronização, personalização e textos externos."
            },
            {
                nome: "Indicadores",
                arquivo: "06-indicadores.html",
                icone: "bar_chart",
                descricao: "Fundamentos e possibilidades de representação das informações."
            }
        ]
    },
    {
        id: "06",
        nome: "Área de conteúdo",
        icone: "dashboard",
        descricao: "Compreenda os limites da identidade visual e a liberdade de organização das páginas.",
        subtemas: [
            {
                nome: "Limites da identidade visual",
                arquivo: "01-identidade.html",
                icone: "verified",
                descricao: "Preservação do fundo, utilização da marca e ausência de rodapé."
            },
            {
                nome: "Margens e alinhamento",
                arquivo: "02-alinhamento.html",
                icone: "format_align_left",
                descricao: "Limites internos e direção natural de leitura."
            },
            {
                nome: "Rolagem independente",
                arquivo: "03-rolagem.html",
                icone: "swap_vert",
                descricao: "Movimentação do conteúdo sem interferência nas demais regiões."
            },
            {
                nome: "Liberdade de composição",
                arquivo: "04-composicao.html",
                icone: "view_quilt",
                descricao: "Possibilidades de distribuição e organização dos componentes."
            }
        ]
    },
    {
        id: "07",
        nome: "Componentes visuais III",
        icone: "touch_app",
        descricao: "Explore os princípios de lógica, psicologia visual e construção de interfaces interativas.",
        subtemas: [
            {
                nome: "Lógica de interação",
                arquivo: "01-logica.html",
                icone: "account_tree",
                descricao: "Sequência natural das atividades e dependência entre informações."
            },
            {
                nome: "Psicologia visual",
                arquivo: "02-psicologia.html",
                icone: "psychology",
                descricao: "Percepção, escala, contraste, proximidade e similaridade."
            },
            {
                nome: "Hierarquia de ações e botões",
                arquivo: "03-botoes.html",
                icone: "ads_click",
                descricao: "Ações primárias, secundárias, terciárias e seus estados."
            },
            {
                nome: "Janelas modais",
                arquivo: "04-modais.html",
                icone: "dialogs",
                descricao: "Estrutura, sobreposição e comportamento das janelas de interação."
            },
            {
                nome: "Campos de preenchimento",
                arquivo: "05-campos.html",
                icone: "edit_note",
                descricao: "Entradas textuais, numéricas e informações complementares."
            },
            {
                nome: "Seletores, datas e horários",
                arquivo: "06-seletores.html",
                icone: "calendar_month",
                descricao: "Escolhas únicas, múltiplas, períodos e agendamentos."
            },
            {
                nome: "Envio de arquivos e mídias",
                arquivo: "07-arquivos.html",
                icone: "cloud_upload",
                descricao: "Seleção, visualização e envio de documentos, imagens e vídeos."
            },
            {
                nome: "Seleção geográfica",
                arquivo: "08-localizacao.html",
                icone: "location_on",
                descricao: "Pesquisa de endereços, coordenadas e seleção em mapas."
            },
            {
                nome: "Validação e confirmação",
                arquivo: "09-validacao.html",
                icone: "fact_check",
                descricao: "Identificação de erros, confirmações e ações irreversíveis."
            },
            {
                nome: "Composição de formulários",
                arquivo: "10-formularios.html",
                icone: "assignment",
                descricao: "Exemplos de organização de processos de cadastro e preenchimento."
            }
        ]
    }
];

function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);

    if (classe) {
        elemento.className = classe;
    }

    if (texto !== undefined) {
        elemento.textContent = texto;
    }

    return elemento;
}

function criarIcone(nome) {
    const icone = criarElemento(
        "span",
        "material-symbols-rounded",
        nome
    );

    icone.setAttribute("aria-hidden", "true");

    return icone;
}

function carregarSumarioModulo() {
    const id = document.body.dataset.modulo;
    const modulo = modulos.find(item => item.id === id);

    if (!modulo) return;

    document.title =
        `Módulo ${modulo.id} — ${modulo.nome} | SISTID`;

    const identificador = document.getElementById(
        "identificador-modulo"
    );

    const titulo = document.getElementById(
        "titulo-modulo"
    );

    const descricao = document.getElementById(
        "descricao-modulo"
    );

    const lista = document.getElementById(
        "lista-subtemas"
    );

    if (!lista) return;

    identificador.textContent = `Módulo ${modulo.id}`;
    titulo.textContent = modulo.nome;
    descricao.textContent = modulo.descricao;

    lista.replaceChildren();

    modulo.subtemas.forEach((subtema, indice) => {
        const cartao = criarElemento(
            "a",
            "cartao-subtema"
        );

        cartao.href =
            `../conteudos/${modulo.id}/${subtema.arquivo}`;

        const icone = criarElemento(
            "div",
            "subtema-icone"
        );

        icone.append(criarIcone(subtema.icone));

        const numero = criarElemento(
            "span",
            "subtema-numero",
            `${Number(modulo.id)}.${indice + 1}`
        );

        const informacoes = criarElemento(
            "div",
            "subtema-informacoes"
        );

        const nome = criarElemento(
            "span",
            "subtema-nome",
            subtema.nome
        );

        const descricaoSubtema = criarElemento(
            "span",
            "subtema-descricao",
            subtema.descricao
        );

        informacoes.append(nome, descricaoSubtema);

        const seta = criarIcone("chevron_right");

        seta.classList.add("subtema-seta");

        cartao.append(
            icone,
            numero,
            informacoes,
            seta
        );

        lista.append(cartao);
    });
}

function criarLinkLeitura(item, tipo) {
    const link = criarElemento(
        "a",
        `link-leitura ${tipo}`
    );

    link.href =
        `../../conteudos/${item.modulo.id}/${item.subtema.arquivo}`;

    const informacoes = criarElemento(
        "div",
        "link-leitura-texto"
    );

    const rotulo = criarElemento(
        "small",
        "",
        tipo === "anterior"
            ? "Assunto anterior"
            : "Próximo assunto"
    );

    const nome = criarElemento(
        "strong",
        "",
        item.subtema.nome
    );

    informacoes.append(rotulo, nome);

    if (tipo === "anterior") {
        link.append(
            criarIcone("arrow_back"),
            informacoes
        );
    } else {
        link.append(
            informacoes,
            criarIcone("arrow_forward")
        );
    }

    return link;
}

function carregarNavegacaoLeitura() {
    const container = document.getElementById(
        "navegacao-leitura"
    );

    if (!container) return;

    const idModulo = document.body.dataset.modulo;
    const arquivo = document.body.dataset.subtema;

    const assuntos = modulos.flatMap(modulo =>
        modulo.subtemas.map(subtema => ({
            modulo,
            subtema
        }))
    );

    const indice = assuntos.findIndex(item =>
        item.modulo.id === idModulo &&
        item.subtema.arquivo === arquivo
    );

    if (indice === -1) return;

    container.replaceChildren();

    if (indice > 0) {
        container.append(
            criarLinkLeitura(
                assuntos[indice - 1],
                "anterior"
            )
        );
    }

    if (indice < assuntos.length - 1) {
        container.append(
            criarLinkLeitura(
                assuntos[indice + 1],
                "proximo"
            )
        );
    }
}

document.addEventListener("DOMContentLoaded", () => {
    carregarSumarioModulo();
    carregarNavegacaoLeitura();
});

(() => {
    const arquivoScript = document.currentScript.src;

    const pastaAssets = new URL(
        "../../assets/",
        arquivoScript
    );

    function inserirBotoesDownload() {
        const voltar = document.querySelector(
            ".cabecalho-apostila .botao-voltar"
        );

        if (!voltar) return;

        let acoes = voltar.closest(".cabecalho-acoes");

        if (!acoes) {
            acoes = document.createElement("div");
            acoes.className = "cabecalho-acoes";

            voltar.before(acoes);
            acoes.appendChild(voltar);
        }

        const arquivos = [
            {
                id: "download-prompt-mestre",
                nome: "Prompt_Mestre_SISTID.txt",
                titulo: "Baixar Prompt Mestre",
                icone: "download"
            },
            {
                id: "download-kit-ia",
                nome: "SISTID_Kit_IA.zip",
                titulo: "Baixar Kit de Padronização para IA",
                icone: "folder_zip"
            }
        ];

        arquivos.forEach(arquivo => {
            if (document.getElementById(arquivo.id)) return;

            const botao = document.createElement("a");

            botao.id = arquivo.id;
            botao.className = "botao-download-prompt";
            botao.href = new URL(
                arquivo.nome,
                pastaAssets
            ).href;

            botao.download = arquivo.nome;
            botao.title = arquivo.titulo;

            botao.setAttribute(
                "aria-label",
                arquivo.titulo
            );

            botao.innerHTML = `
                <span class="material-symbols-rounded"
                      aria-hidden="true">
                    ${arquivo.icone}
                </span>
            `;

            acoes.insertBefore(botao, voltar);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            inserirBotoesDownload
        );
    } else {
        inserirBotoesDownload();
    }
})();
