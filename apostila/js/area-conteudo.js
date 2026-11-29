
(() => {
    const obter = id => document.getElementById(id);

    const icone = nome =>
        `<span class="material-symbols-rounded" aria-hidden="true">${nome}</span>`;

    function indicador(rotulo, valor, destaque = false) {
        return `
            <div class="ac-caixa ${destaque ? "ac-caixa-destaque" : ""}">
                <span class="ac-texto">${rotulo}</span>
                <div class="ac-valor">${valor}</div>
                <span class="ac-texto">Registros do período atual.</span>
            </div>
        `;
    }

    function registro(titulo, descricao, simbolo = "description") {
        return `
            <div class="ac-registro">
                ${icone(simbolo)}
                <div class="ac-registro-textos">
                    <span class="ac-registro-titulo">${titulo}</span>
                    <span class="ac-registro-descricao">${descricao}</span>
                </div>
            </div>
        `;
    }

    function montarInterface(container) {
        container.classList.add("ac-interface");

        const atalhos = [
            ["dashboard", "Visão geral"],
            ["school", "Formação"],
            ["groups", "Participantes"],
            ["folder", "Materiais"],
            ["assignment", "Registros"],
            ["monitoring", "Indicadores"]
        ];

        container.innerHTML = `
            <aside class="ac-sidebar" tabindex="0"
                aria-label="Menu lateral da demonstração">

                <img class="ac-logo"
                    src="../../../assets/logoregular.png"
                    alt="SISTID">

                <div class="ac-perfil">
                    <div class="ac-avatar">MS</div>
                    <div>
                        <div class="ac-perfil-nome">Maria Silva</div>
                        <div class="ac-perfil-funcao">Facilitadora</div>
                    </div>
                </div>

                ${atalhos.map(([simbolo, nome], i) => `
                    <div class="ac-atalho ${i === 0 ? "ativo" : ""}">
                        ${icone(simbolo)}
                        <span>${nome}</span>
                    </div>
                `).join("")}

                <div class="ac-sidebar-inferior">
                    <div class="ac-atalho">
                        ${icone("logout")}
                        Sair da conta
                    </div>
                    <div class="ac-rodape-sidebar">
                        Rodapé aqui
                    </div>
                </div>
            </aside>

            <div class="ac-principal">
                <div class="ac-header">
                    <div class="ac-header-localizacao">
                        <span class="material-symbols-rounded ac-menu-mobile"
                            aria-hidden="true">menu</span>
                        <span data-ac-localizacao>Visão geral</span>
                    </div>

                    <div class="ac-header-acoes">
                        <span class="material-symbols-rounded"
                            style="color:#A0191E"
                            aria-hidden="true">notifications</span>
                        <div class="ac-avatar">MS</div>
                        ${icone("more_vert")}
                    </div>
                </div>

                <div class="ac-conteudo" tabindex="0"
                    aria-label="Área de conteúdo da demonstração">
                    <div class="ac-conteudo-interno"></div>
                </div>
            </div>
        `;

        return {
            container,
            sidebar: container.querySelector(".ac-sidebar"),
            header: container.querySelector(".ac-header"),
            conteudo: container.querySelector(".ac-conteudo"),
            interno: container.querySelector(".ac-conteudo-interno"),
            localizacao: container.querySelector("[data-ac-localizacao]")
        };
    }

    function paginaGeral() {
        return `
            <div class="ac-titulo">Visão geral</div>

            <div class="ac-grade">
                ${indicador("Participantes", "128")}
                ${indicador("Formações realizadas", "46", true)}
            </div>

            <div class="ac-subtitulo">Atividades recentes</div>

            <div class="ac-caixa">
                ${registro(
                    "Formação territorial",
                    "Atividade de acompanhamento comunitário.",
                    "school"
                )}
                ${registro(
                    "Organização documental",
                    "Atualização dos registros disponíveis.",
                    "folder"
                )}
            </div>

            <div class="ac-grade">
                ${indicador("Materiais disponíveis", "86")}
                ${indicador("Turmas em andamento", "8")}
            </div>
        `;
    }

    function iniciarIdentidade() {
        const container = obter("ac-identidade-interface");

        if (!container) return;

        const modelo = montarInterface(container);
        const controle = obter("ac-identidade-modo");
        const estado = obter("ac-identidade-estado");

        const descricoes = {
            correto: "O fundo permanece creme, a identidade institucional está concentrada no menu e as informações são agrupadas em caixas.",
            logo: "A repetição do logotipo na área de conteúdo acrescenta uma identificação institucional desnecessária.",
            fundo: "A alteração da cor estrutural compromete a continuidade visual entre os módulos.",
            textura: "O uso de grafismos como fundo da área de conteúdo interfere na uniformidade da estrutura.",
            rodape: "A inclusão de outro rodapé repete uma região já reservada no menu lateral."
        };

        function atualizar() {
            const modo = controle.value;

            modelo.interno.innerHTML = paginaGeral();

            modelo.conteudo.style.background = "#FAF0E1";

            if (modo === "logo") {
                const logo = document.createElement("img");

                logo.src = "../../../assets/logovermelha.png";
                logo.alt = "Exemplo de logotipo repetido";
                logo.className = "ac-logo-repetido";

                modelo.interno.prepend(logo);
            }

            if (modo === "fundo") {
                modelo.conteudo.style.background = "#FAAA28";
            }

            if (modo === "textura") {
                modelo.conteudo.style.backgroundImage =
                    "url('../../../assets/Posse Plena - Sistema de Inteligência Socioterritorial - Background 1.png')";

                modelo.conteudo.style.backgroundSize = "cover";
                modelo.conteudo.style.backgroundPosition = "center";
            }

            if (modo === "rodape") {
                const rodape = document.createElement("div");

                rodape.className = "ac-rodape-incorreto";
                rodape.textContent = "SISTID — Rodapé repetido na página";

                modelo.interno.append(rodape);
            }

            modelo.conteudo.scrollTop =
                modo === "rodape"
                    ? modelo.conteudo.scrollHeight
                    : 0;

            estado.textContent = descricoes[modo];
        }

        controle.addEventListener("change", atualizar);

        obter("ac-restaurar-identidade")
            .addEventListener("click", () => {
                controle.value = "correto";
                atualizar();
            });

        atualizar();
    }

    function iniciarAlinhamento() {
        const amostra = obter("ac-alinhamento-amostra");

        if (!amostra) return;

        const alinhamento = obter("ac-alinhamento-modo");
        const horizontal = obter("ac-margem-horizontal");
        const superior = obter("ac-margem-superior");
        const inferior = obter("ac-margem-inferior");

        function atualizar() {
            amostra.classList.toggle(
                "centralizado",
                alinhamento.value === "centro"
            );

            amostra.classList.toggle(
                "direita",
                alinhamento.value === "direita"
            );

            amostra.style.padding =
                `${superior.value}px ${horizontal.value}px ${inferior.value}px`;

            obter("ac-valor-horizontal")
                .textContent = `${horizontal.value} px`;

            obter("ac-valor-superior")
                .textContent = `${superior.value} px`;

            obter("ac-valor-inferior")
                .textContent = `${inferior.value} px`;

            let descricao = "";

            if (alinhamento.value !== "esquerda") {
                descricao =
                    "O alinhamento geral deixou de acompanhar a direção de leitura estabelecida para o conteúdo.";
            } else if (Number(horizontal.value) < 12) {
                descricao =
                    "As margens laterais reduzidas aproximam excessivamente os componentes dos limites da área de conteúdo.";
            } else if (Number(horizontal.value) > 60) {
                descricao =
                    "Margens muito amplas podem reduzir desnecessariamente o espaço disponível para as informações.";
            } else {
                descricao =
                    "O alinhamento à esquerda e a presença das margens preservam uma organização espacial reconhecível.";
            }

            obter("ac-alinhamento-estado")
                .textContent = descricao;
        }

        [horizontal, superior, inferior]
            .forEach(controle => {
                controle.addEventListener("input", atualizar);
            });

        alinhamento.addEventListener("change", atualizar);

        obter("ac-referencia-desktop")
            .addEventListener("click", () => {
                horizontal.value = 42;
                superior.value = 35;
                inferior.value = 24;
                alinhamento.value = "esquerda";
                atualizar();
            });

        obter("ac-referencia-mobile")
            .addEventListener("click", () => {
                horizontal.value = 18;
                superior.value = 25;
                inferior.value = 20;
                alinhamento.value = "esquerda";
                atualizar();
            });

        atualizar();
    }

    function iniciarRolagem() {
        const container = obter("ac-rolagem-interface");

        if (!container) return;

        const modelo = montarInterface(container);

        modelo.interno.innerHTML = `
            ${paginaGeral()}

            <div class="ac-caixa">
                <div class="ac-subtitulo">Documentação</div>
                ${registro("Relatório de acompanhamento", "Documento disponível para consulta.")}
                ${registro("Registro de participação", "Informações referentes às atividades realizadas.")}
                ${registro("Materiais de formação", "Recursos disponibilizados aos participantes.")}
            </div>

            <div class="ac-caixa">
                <div class="ac-subtitulo">Último componente da página</div>
                <p class="ac-texto">
                    O conteúdo termina após esta caixa,
                    preservando somente a margem inferior.
                </p>
            </div>
        `;

        function atualizar() {
            obter("ac-posicao-menu")
                .textContent =
                    `${Math.round(modelo.sidebar.scrollTop)} px`;

            obter("ac-posicao-conteudo")
                .textContent =
                    `${Math.round(modelo.conteudo.scrollTop)} px`;

            const limite =
                modelo.conteudo.scrollHeight -
                modelo.conteudo.clientHeight;

            obter("ac-estado-rolagem")
                .textContent =
                    modelo.conteudo.scrollTop >= limite - 2
                        ? "Fim do conteúdo: não existe outro rodapé nesta região."
                        : "O cabeçalho permanece visível durante a rolagem.";
        }

        modelo.sidebar.addEventListener("scroll", atualizar);
        modelo.conteudo.addEventListener("scroll", atualizar);

        obter("ac-rolagem-topo")
            .addEventListener("click", () => {
                modelo.conteudo.scrollTop = 0;
                atualizar();
            });

        obter("ac-rolagem-fim")
            .addEventListener("click", () => {
                modelo.conteudo.scrollTop =
                    modelo.conteudo.scrollHeight;

                atualizar();
            });

        obter("ac-rolagem-rodape")
            .addEventListener("click", () => {
                modelo.sidebar.scrollTop =
                    modelo.sidebar.scrollHeight;

                atualizar();
            });

        obter("ac-restaurar-rolagem")
            .addEventListener("click", () => {
                modelo.sidebar.scrollTop = 0;
                modelo.conteudo.scrollTop = 0;
                atualizar();
            });

        atualizar();
    }

    function iniciarComposicao() {
        const container = obter("ac-composicao-interface");

        if (!container) return;

        const modelo = montarInterface(container);

        const dados = {
            geral: {
                titulo: "Visão geral",
                html: paginaGeral(),
                descricao:
                    "Composição orientada à síntese das informações, combinando caixas de diferentes dimensões e destaques pontuais."
            },
            registros: {
                titulo: "Registros",
                html: `
                    <div class="ac-titulo">Registros</div>

                    <div class="ac-caixa">
                        <div class="ac-subtitulo">Consulta de registros</div>

                        <label for="ac-busca-registro" class="ac-texto">
                            Pesquisar registros
                        </label>

                        <input class="entrada" id="ac-busca-registro"
                            type="search" placeholder="Digite um nome">

                        <div id="ac-lista-registros">
                            ${registro("Formação territorial", "Registro de formação comunitária.", "description")}
                            ${registro("Acompanhamento pedagógico", "Relatório de atividades.", "description")}
                            ${registro("Organização documental", "Atualização de materiais.", "folder")}
                            ${registro("Participação comunitária", "Registro de participantes.", "groups")}
                        </div>

                        <p class="ac-texto" id="ac-registros-vazio" hidden>
                            Nenhum registro correspondente.
                        </p>
                    </div>
                `,
                descricao:
                    "Composição orientada à consulta, com predominância de superfícies padronizadas e informações organizadas em uma lista."
            },
            formacao: {
                titulo: "Formação",
                html: `
                    <div class="ac-titulo">Formação</div>

                    <div class="ac-caixa" style="background:#FCE6B8;border-color:#E5CB94">
                        <span class="ac-texto">Formações disponíveis</span>
                        <div class="ac-valor">24</div>
                        <span class="ac-texto">
                            Consulte as atividades de formação.
                        </span>
                    </div>

                    <div class="ac-subtitulo">Atividades disponíveis</div>

                    <div class="ac-caixa">
                        <div class="ac-subtitulo">Formação territorial</div>
                        <p class="ac-texto">Gestão e acompanhamento do território.</p>
                        <p class="ac-texto">32 participantes · Em andamento</p>
                    </div>

                    <div class="ac-caixa">
                        <div class="ac-subtitulo">Gestão comunitária</div>
                        <p class="ac-texto">Organização e planejamento de atividades.</p>
                        <p class="ac-texto">24 participantes · Em andamento</p>
                    </div>
                `,
                descricao:
                    "Composição orientada à apresentação de atividades, com destaque introdutório e caixas organizadas conforme a natureza das informações."
            }
        };

        function atualizar(pagina) {
            const dadosPagina = dados[pagina];

            modelo.interno.innerHTML = dadosPagina.html;
            modelo.localizacao.textContent = dadosPagina.titulo;
            modelo.conteudo.scrollTop = 0;

            modelo.sidebar.querySelectorAll(".ac-atalho")
                .forEach(atalho => {
                    atalho.classList.toggle(
                        "ativo",
                        atalho.textContent.trim().endsWith(dadosPagina.titulo)
                    );
                });

            document.querySelectorAll("[data-ac-composicao]")
                .forEach(botao => {
                    const selecionado =
                        botao.dataset.acComposicao === pagina;

                    botao.classList.toggle("botao-primario", selecionado);
                    botao.classList.toggle("botao-secundario", !selecionado);

                    botao.setAttribute(
                        "aria-pressed",
                        String(selecionado)
                    );
                });

            obter("ac-composicao-estado")
                .textContent = dadosPagina.descricao;

            const busca = obter("ac-busca-registro");

            if (busca) {
                busca.addEventListener("input", () => {
                    const termo = busca.value.trim().toLocaleLowerCase("pt-BR");

                    const registros = modelo.interno
                        .querySelectorAll(".ac-registro");

                    let encontrados = 0;

                    registros.forEach(item => {
                        const corresponde = item.textContent
                            .toLocaleLowerCase("pt-BR")
                            .includes(termo);

                        item.hidden = !corresponde;

                        if (corresponde) encontrados++;
                    });

                    obter("ac-registros-vazio")
                        .hidden = encontrados > 0;
                });
            }
        }

        document.querySelectorAll("[data-ac-composicao]")
            .forEach(botao => {
                botao.addEventListener("click", () => {
                    atualizar(botao.dataset.acComposicao);
                });
            });

        const desktop = obter("ac-composicao-desktop");
        const mobile = obter("ac-composicao-mobile");

        function definirDispositivo(modoMobile) {
            container.classList.toggle("mobile", modoMobile);

            desktop.classList.toggle("botao-primario", !modoMobile);
            desktop.classList.toggle("botao-secundario", modoMobile);

            mobile.classList.toggle("botao-primario", modoMobile);
            mobile.classList.toggle("botao-secundario", !modoMobile);

            desktop.setAttribute("aria-pressed", String(!modoMobile));
            mobile.setAttribute("aria-pressed", String(modoMobile));

            modelo.conteudo.scrollTop = 0;
        }

        desktop.addEventListener("click", () => definirDispositivo(false));
        mobile.addEventListener("click", () => definirDispositivo(true));

        atualizar("geral");
        definirDispositivo(window.innerWidth <= 650);
    }

    document.addEventListener("DOMContentLoaded", () => {
        iniciarIdentidade();
        iniciarAlinhamento();
        iniciarRolagem();
        iniciarComposicao();
    });
})();
