
(() => {
    const icone = nome =>
        `<span class="material-symbols-rounded" aria-hidden="true">${nome}</span>`;

    function montarCabecalho(container) {
        const id = container.id;
        const interativo = container.dataset.interativo !== "false";

        container.classList.add("cabecalho-modelo");

        container.innerHTML = `
            <div class="linha" style="flex-wrap:nowrap;min-width:0;gap:8px">
                <button type="button"
                    class="cabecalho-modelo-botao cabecalho-modelo-menu"
                    aria-label="Abrir menu lateral"
                    aria-expanded="false">
                    ${icone("menu")}
                </button>

                <div class="cabecalho-modelo-localizacao">
                    <span data-pagina-principal>Formação</span>
                    <span class="cabecalho-modelo-separador" data-separador>·</span>
                    <span class="cabecalho-modelo-atual" data-pagina-secundaria>Visão geral</span>
                </div>
            </div>

            <div class="cabecalho-modelo-acoes">

                <button type="button"
                    class="cabecalho-modelo-botao cabecalho-modelo-notificacao"
                    data-abrir-notificacoes
                    aria-label="Notificações"
                    aria-controls="${id}-notificacoes"
                    aria-expanded="false">

                    ${icone("notifications")}
                    <span class="cabecalho-modelo-ponto"></span>

                </button>

                <div class="cabecalho-modelo-perfil">

                    <div class="cabecalho-modelo-avatar">
                        <span data-iniciais>MS</span>
                        <img data-foto alt="Fotografia de perfil" hidden>
                    </div>

                    <div class="cabecalho-modelo-identificacao">
                        <span class="cabecalho-modelo-nome" data-nome>Maria Silva</span>
                        <span class="cabecalho-modelo-funcao" data-funcao>Facilitadora</span>
                    </div>

                    <button type="button"
                        class="cabecalho-modelo-botao"
                        data-abrir-opcoes
                        aria-label="Opções do perfil"
                        aria-controls="${id}-opcoes"
                        aria-expanded="false">

                        ${icone("more_vert")}

                    </button>
                </div>

            </div>

            <section class="cabecalho-painel" id="${id}-notificacoes"
                data-painel-notificacoes
                aria-label="Notificações"
                hidden>

                <div class="cabecalho-painel-topo">
                    <h3>Notificações</h3>
                    <button type="button" class="cabecalho-modelo-botao"
                        data-fechar-painel aria-label="Fechar notificações">
                        ${icone("close")}
                    </button>
                </div>

                <small data-contagem-notificacoes></small>

                <div class="cabecalho-painel-lista"
                    data-lista-notificacoes
                    style="margin-top:12px">
                </div>

                <button type="button"
                    class="botao botao-secundario"
                    data-marcar-todas
                    style="margin-top:16px;width:100%">
                    Marcar todas como lidas
                </button>

            </section>

            <section class="cabecalho-painel"
                id="${id}-opcoes"
                data-painel-opcoes
                aria-label="Opções do perfil"
                hidden>

                <div class="cabecalho-painel-topo">
                    <h3>Minha conta</h3>
                    <button type="button" class="cabecalho-modelo-botao"
                        data-fechar-painel aria-label="Fechar opções">
                        ${icone("close")}
                    </button>
                </div>

                <button type="button" class="cabecalho-opcao" data-opcao="Meu perfil">
                    ${icone("person")} Meu perfil
                </button>

                <button type="button" class="cabecalho-opcao" data-opcao="Configurações">
                    ${icone("settings")} Configurações
                </button>

                <button type="button" class="cabecalho-opcao" data-opcao="Segurança">
                    ${icone("lock")} Segurança
                </button>

            </section>
        `;

        const notificacoes = [];

        const botaoNotificacoes =
            container.querySelector("[data-abrir-notificacoes]");

        const botaoOpcoes =
            container.querySelector("[data-abrir-opcoes]");

        const painelNotificacoes =
            container.querySelector("[data-painel-notificacoes]");

        const painelOpcoes =
            container.querySelector("[data-painel-opcoes]");

        function fecharPaineis() {
            painelNotificacoes.hidden = true;
            painelOpcoes.hidden = true;

            botaoNotificacoes.setAttribute("aria-expanded", "false");
            botaoOpcoes.setAttribute("aria-expanded", "false");
        }

        function alternarPainel(painel, botao) {
            const abrir = painel.hidden;

            fecharPaineis();

            painel.hidden = !abrir;
            botao.setAttribute("aria-expanded", String(abrir));
        }

        function atualizarNotificacoes() {
            const lista =
                container.querySelector("[data-lista-notificacoes]");

            const naoLidas =
                notificacoes.filter(item => !item.lida).length;

            container.querySelector(".cabecalho-modelo-ponto")
                .hidden = naoLidas === 0;

            container.querySelector("[data-contagem-notificacoes]")
                .textContent = `${naoLidas} não lida(s)`;

            botaoNotificacoes.setAttribute(
                "aria-label",
                `Notificações: ${naoLidas} não lida(s)`
            );

            lista.replaceChildren();

            if (!notificacoes.length) {
                const vazio = document.createElement("p");
                vazio.textContent = "Nenhuma notificação disponível.";
                lista.append(vazio);
            }

            notificacoes.forEach(item => {
                const botao = document.createElement("button");

                botao.type = "button";
                botao.className =
                    "cabecalho-notificacao-item" +
                    (item.lida ? "" : " nao-lida");

                const simbolo = document.createElement("span");
                simbolo.className = "material-symbols-rounded";
                simbolo.textContent = item.icone;
                simbolo.setAttribute("aria-hidden", "true");

                const textos = document.createElement("span");
                textos.className = "cabecalho-notificacao-texto";

                const titulo = document.createElement("span");
                titulo.className = "cabecalho-notificacao-titulo";
                titulo.textContent = item.titulo;

                const descricao = document.createElement("span");
                descricao.className = "cabecalho-notificacao-descricao";
                descricao.textContent = item.descricao;

                const estado = document.createElement("span");
                estado.className = "cabecalho-notificacao-estado";
                estado.textContent = item.lida ? "Lida" : "Não lida";

                textos.append(titulo, descricao, estado);
                botao.append(simbolo, textos);

                botao.addEventListener("click", () => {
                    item.lida = true;
                    atualizarNotificacoes();
                });

                lista.append(botao);
            });

            container.querySelector("[data-marcar-todas]")
                .disabled = naoLidas === 0;

            const laboratorio =
                container.closest("[data-laboratorio]");

            const contador =
                laboratorio?.querySelector("[data-total-nao-lidas]");

            if (contador) {
                contador.textContent = String(naoLidas);
            }
        }

        function adicionarNotificacao() {
            notificacoes.unshift({
                titulo: "Novo material disponível",
                descricao: "Um documento foi disponibilizado para sua turma.",
                icone: "description",
                lida: false
            });

            atualizarNotificacoes();
        }

        function restaurarNotificacoes() {
            notificacoes.splice(
                0,
                notificacoes.length,
                {
                    titulo: "Atividade atualizada",
                    descricao: "O prazo de uma atividade foi alterado.",
                    icone: "calendar_month",
                    lida: false
                },
                {
                    titulo: "Novo material",
                    descricao: "Um recurso de aprendizagem está disponível.",
                    icone: "folder",
                    lida: false
                },
                {
                    titulo: "Formação confirmada",
                    descricao: "Sua participação foi registrada.",
                    icone: "check_circle",
                    lida: true
                }
            );

            atualizarNotificacoes();
        }

        function definirLocalizacao(pagina, subpagina) {
            const principal =
                container.querySelector("[data-pagina-principal]");

            const secundaria =
                container.querySelector("[data-pagina-secundaria]");

            const separador =
                container.querySelector("[data-separador]");

            principal.textContent = pagina || "Página";
            secundaria.textContent = subpagina || "";

            secundaria.hidden = !subpagina;
            separador.hidden = !subpagina;

            principal.classList.toggle(
                "cabecalho-modelo-atual",
                !subpagina
            );
        }

        function definirPerfil(nome, funcao) {
            const palavras =
                nome.trim().split(/\s+/).filter(Boolean);

            let iniciais = "?";

            if (palavras.length === 1) {
                iniciais = palavras[0].slice(0, 2);
            } else if (palavras.length > 1) {
                iniciais =
                    palavras[0][0] +
                    palavras[palavras.length - 1][0];
            }

            container.querySelector("[data-nome]")
                .textContent = nome.trim() || "Nome do usuário";

            container.querySelector("[data-funcao]")
                .textContent = funcao.trim() || "Função";

            container.querySelector("[data-iniciais]")
                .textContent = iniciais.toUpperCase();
        }

        let fotoURL = null;

        function removerFoto() {
            const foto = container.querySelector("[data-foto]");
            const iniciais = container.querySelector("[data-iniciais]");

            foto.hidden = true;
            foto.removeAttribute("src");
            iniciais.hidden = false;

            if (fotoURL) {
                URL.revokeObjectURL(fotoURL);
                fotoURL = null;
            }
        }

        function definirFoto(arquivo) {
            if (!arquivo) return;

            if (
                !["image/png", "image/jpeg", "image/webp"]
                    .includes(arquivo.type)
            ) {
                return "Selecione uma imagem PNG, JPEG ou WEBP.";
            }

            if (arquivo.size > 10 * 1024 * 1024) {
                return "Selecione uma imagem de até 10 MB.";
            }

            removerFoto();

            fotoURL = URL.createObjectURL(arquivo);

            const foto = container.querySelector("[data-foto]");
            const iniciais = container.querySelector("[data-iniciais]");

            foto.onload = () => {
                foto.hidden = false;
                iniciais.hidden = true;
            };

            foto.onerror = () => removerFoto();

            foto.src = fotoURL;

            return "";
        }

        if (interativo) {
            botaoNotificacoes.addEventListener("click", () => {
                alternarPainel(painelNotificacoes, botaoNotificacoes);
            });

            botaoOpcoes.addEventListener("click", () => {
                alternarPainel(painelOpcoes, botaoOpcoes);
            });

            container.querySelectorAll("[data-fechar-painel]")
                .forEach(botao => {
                    botao.addEventListener("click", () => {
                        const painel = botao.closest(".cabecalho-painel");

                        fecharPaineis();

                        (
                            painel === painelNotificacoes
                                ? botaoNotificacoes
                                : botaoOpcoes
                        ).focus({ preventScroll: true });
                    });
                });

            container.querySelector("[data-marcar-todas]")
                .addEventListener("click", () => {
                    notificacoes.forEach(item => {
                        item.lida = true;
                    });

                    atualizarNotificacoes();
                });

            container.querySelectorAll("[data-opcao]")
                .forEach(botao => {
                    botao.addEventListener("click", () => {
                        const laboratorio =
                            container.closest("[data-laboratorio]");

                        const resultado =
                            laboratorio?.querySelector("[data-opcao-selecionada]");

                        if (resultado) {
                            resultado.textContent =
                                `Opção selecionada: ${botao.dataset.opcao}.`;
                        }

                        fecharPaineis();
                        botaoOpcoes.focus({ preventScroll: true });
                    });
                });

            document.addEventListener("click", evento => {
                if (!container.contains(evento.target)) {
                    fecharPaineis();
                }
            });

            container.addEventListener("keydown", evento => {
                if (evento.key !== "Escape") return;

                if (!painelNotificacoes.hidden) {
                    fecharPaineis();
                    botaoNotificacoes.focus();
                } else if (!painelOpcoes.hidden) {
                    fecharPaineis();
                    botaoOpcoes.focus();
                }
            });
        } else {
            botaoNotificacoes.disabled = true;
            botaoOpcoes.disabled = true;
        }

        restaurarNotificacoes();

        return {
            definirLocalizacao,
            definirPerfil,
            definirFoto,
            removerFoto,
            adicionarNotificacao,
            restaurarNotificacoes,
            fecharPaineis
        };
    }

    document.addEventListener("DOMContentLoaded", () => {
        const modelos = {};

        document.querySelectorAll("[data-cabecalho]")
            .forEach(container => {
                modelos[container.id] = montarCabecalho(container);
            });

        const pagina = document.getElementById("pagina-principal");
        const subpagina = document.getElementById("pagina-secundaria");
        const possuiSubpagina = document.getElementById("possui-subpagina");

        if (pagina && modelos["cabecalho-localizacao"]) {
            const modelo = modelos["cabecalho-localizacao"];

            function atualizarLocalizacao() {
                subpagina.disabled = !possuiSubpagina.checked;

                modelo.definirLocalizacao(
                    pagina.value.trim(),
                    possuiSubpagina.checked
                        ? subpagina.value.trim()
                        : ""
                );
            }

            pagina.addEventListener("input", atualizarLocalizacao);
            subpagina.addEventListener("input", atualizarLocalizacao);
            possuiSubpagina.addEventListener("change", atualizarLocalizacao);

            document.getElementById("restaurar-localizacao")
                .addEventListener("click", () => {
                    pagina.value = "Formação";
                    subpagina.value = "Visão geral";
                    possuiSubpagina.checked = true;
                    atualizarLocalizacao();
                });

            atualizarLocalizacao();
        }

        if (modelos["cabecalho-notificacoes"]) {
            const modelo = modelos["cabecalho-notificacoes"];

            document.getElementById("adicionar-notificacao")
                .addEventListener("click", modelo.adicionarNotificacao);

            document.getElementById("restaurar-notificacoes")
                .addEventListener("click", () => {
                    modelo.fecharPaineis();
                    modelo.restaurarNotificacoes();
                });
        }

        if (modelos["cabecalho-perfil"]) {
            const modelo = modelos["cabecalho-perfil"];
            const nome = document.getElementById("nome-perfil");
            const funcao = document.getElementById("funcao-perfil");
            const arquivo = document.getElementById("foto-perfil");
            const estado = document.getElementById("estado-perfil");

            function atualizarPerfil() {
                modelo.definirPerfil(nome.value, funcao.value);
            }

            nome.addEventListener("input", atualizarPerfil);
            funcao.addEventListener("input", atualizarPerfil);

            arquivo.addEventListener("change", () => {
                const foto = arquivo.files[0];

                if (!foto) return;

                estado.textContent =
                    modelo.definirFoto(foto) ||
                    "Fotografia selecionada para demonstração.";
            });

            document.getElementById("remover-foto")
                .addEventListener("click", () => {
                    modelo.removerFoto();
                    arquivo.value = "";
                    estado.textContent = "Fotografia removida.";
                });

            document.getElementById("restaurar-perfil")
                .addEventListener("click", () => {
                    nome.value = "Maria Silva";
                    funcao.value = "Facilitadora";
                    arquivo.value = "";

                    modelo.removerFoto();
                    modelo.fecharPaineis();

                    estado.textContent = "";
                    atualizarPerfil();
                });
        }

        const shell = document.getElementById("laboratorio-cabecalho-mobile");

        if (shell) {
            const header = document.getElementById("cabecalho-mobile");
            const modelo = modelos["cabecalho-mobile"];
            const menu = document.getElementById("sidebar-cabecalho");
            const principal = document.getElementById("principal-cabecalho");
            const abrir = header.querySelector(".cabecalho-modelo-menu");
            const fechar = document.getElementById("fechar-sidebar");
            const fundo = document.getElementById("fundo-sidebar");
            const desktop = document.getElementById("header-desktop");
            const mobile = document.getElementById("header-mobile");
            const estado = document.getElementById("estado-mobile");

            function controlarMenu(aberto, devolverFoco = false) {
                const modoMobile = shell.classList.contains("mobile");

                shell.classList.toggle(
                    "menu-aberto",
                    modoMobile && aberto
                );

                menu.inert = modoMobile && !aberto;
                principal.inert = modoMobile && aberto;

                abrir.setAttribute(
                    "aria-expanded",
                    String(modoMobile && aberto)
                );

                if (modoMobile && aberto) {
                    modelo.fecharPaineis();
                    fechar.focus({ preventScroll: true });
                } else if (modoMobile && devolverFoco) {
                    abrir.focus({ preventScroll: true });
                }
            }

            function definirModo(modoMobile) {
                shell.classList.toggle("mobile", modoMobile);

                desktop.classList.toggle("botao-primario", !modoMobile);
                desktop.classList.toggle("botao-secundario", modoMobile);
                mobile.classList.toggle("botao-primario", modoMobile);
                mobile.classList.toggle("botao-secundario", !modoMobile);

                desktop.setAttribute("aria-pressed", String(!modoMobile));
                mobile.setAttribute("aria-pressed", String(modoMobile));

                controlarMenu(false);
                modelo.fecharPaineis();

                estado.textContent = modoMobile
                    ? "Mobile: cabeçalho de 64 px, menu recolhido e perfil compactado."
                    : "Desktop: cabeçalho de 75 px e menu lateral permanente.";
            }

            desktop.addEventListener("click", () => definirModo(false));
            mobile.addEventListener("click", () => definirModo(true));

            abrir.addEventListener("click", () => controlarMenu(true));
            fechar.addEventListener("click", () => controlarMenu(false, true));
            fundo.addEventListener("click", () => controlarMenu(false, true));

            shell.querySelectorAll("[data-destino]")
                .forEach(botao => {
                    botao.addEventListener("click", () => {
                        shell.querySelectorAll("[data-destino]")
                            .forEach(item => {
                                item.classList.toggle("ativo", item === botao);

                                if (item === botao) {
                                    item.setAttribute("aria-current", "page");
                                } else {
                                    item.removeAttribute("aria-current");
                                }
                            });

                        modelo.definirLocalizacao(
                            "Formação",
                            botao.dataset.destino
                        );

                        document.getElementById("titulo-mobile")
                            .textContent = botao.dataset.destino;

                        controlarMenu(false, true);
                    });
                });

            shell.addEventListener("keydown", evento => {
                if (
                    evento.key === "Escape" &&
                    shell.classList.contains("menu-aberto")
                ) {
                    controlarMenu(false, true);
                }
            });

            definirModo(window.innerWidth <= 700);
        }
    });
})();
