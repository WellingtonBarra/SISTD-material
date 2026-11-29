
(() => {
    const obter = id => document.getElementById(id);

    function iniciarHierarquia() {
        const controle = obter("cv-hierarquia-modo");
        const amostra = obter("cv-hierarquia-amostra");

        if (!controle || !amostra) return;

        const estilos = {
            correto: [
                [32, 600, "#A0191E"],
                [24, 500, "#A0191E"],
                [17, 500, "#1E1E1E"],
                [14, 400, "#656565"]
            ],
            uniforme: [
                [18, 400, "#1E1E1E"],
                [18, 400, "#1E1E1E"],
                [18, 400, "#1E1E1E"],
                [18, 400, "#1E1E1E"]
            ],
            excessivo: [
                [32, 600, "#A0191E"],
                [32, 600, "#A0191E"],
                [28, 600, "#A0191E"],
                [20, 600, "#A0191E"]
            ],
            invertido: [
                [14, 400, "#656565"],
                [18, 400, "#656565"],
                [24, 500, "#1E1E1E"],
                [28, 600, "#A0191E"]
            ]
        };

        const descricoes = {
            correto: "A importância das informações é comunicada por tamanho, peso e cor, preservando uma direção clara de leitura.",
            uniforme: "Sem diferenças suficientes entre os textos, torna-se mais difícil reconhecer o assunto principal.",
            excessivo: "Quando todos os elementos recebem destaque, passam a competir entre si pela atenção do usuário.",
            invertido: "Informações complementares recebem mais destaque que os títulos e os valores importantes."
        };

        function atualizar() {
            const modo = controle.value;

            amostra.querySelectorAll("[data-nivel]")
                .forEach(elemento => {
                    const nivel = Number(elemento.dataset.nivel);
                    const [tamanho, peso, cor] = estilos[modo][nivel];

                    elemento.style.fontSize = `${tamanho}px`;
                    elemento.style.fontWeight = peso;
                    elemento.style.color = cor;
                });

            obter("cv-hierarquia-estado")
                .textContent = descricoes[modo];
        }

        controle.addEventListener("change", atualizar);

        obter("cv-restaurar-hierarquia")
            .addEventListener("click", () => {
                controle.value = "correto";
                atualizar();
            });

        atualizar();
    }

    function iniciarEspacamento() {
        const interno = obter("cv-distancia-interna");
        const externo = obter("cv-distancia-externa");

        if (!interno || !externo) return;

        const amostra = obter("cv-espacamento-amostra");

        function atualizar() {
            amostra.style.gap = `${externo.value}px`;

            amostra.querySelectorAll("[data-grupo-texto]")
                .forEach(elemento => {
                    elemento.style.gap = `${interno.value}px`;
                });

            obter("cv-valor-interno")
                .textContent = `${interno.value} px`;

            obter("cv-valor-externo")
                .textContent = `${externo.value} px`;

            const adequado =
                Number(interno.value) >= 4 &&
                Number(interno.value) <= 8 &&
                Number(externo.value) >= 16 &&
                Number(externo.value) <= 32;

            obter("cv-estado-espacamento").textContent = adequado
                ? "Os elementos relacionados permanecem próximos e os grupos são visualmente distinguíveis."
                : "Observe como a alteração das distâncias pode enfraquecer a relação entre as informações.";
        }

        interno.addEventListener("input", atualizar);
        externo.addEventListener("input", atualizar);

        obter("cv-restaurar-espacamento")
            .addEventListener("click", () => {
                interno.value = 6;
                externo.value = 24;
                atualizar();
            });

        atualizar();
    }

    function iniciarToast() {
        const toast = obter("cv-toast-demonstracao");

        if (!toast) return;

        const titulo = obter("cv-toast-titulo");
        const descricao = obter("cv-toast-descricao");
        const estado = obter("cv-toast-estado");
        const anuncio = obter("cv-toast-anuncio");

        let temporizador = null;

        const mensagens = {
            sucesso: {
                titulo: "Registro concluído",
                descricao: "As informações foram salvas com sucesso."
            },
            erro: {
                titulo: "Não foi possível salvar",
                descricao: "Ocorreu um erro durante o registro. Tente novamente."
            },
            acesso: {
                titulo: "Sem acesso",
                descricao: "Seu perfil não possui permissão para realizar esta ação."
            },
            incompleto: {
                titulo: "Informações incompletas",
                descricao: "Verifique os campos obrigatórios antes de continuar."
            },
            inexistente: {
                titulo: "Registro não encontrado",
                descricao: "O registro solicitado não está disponível."
            },
            informacao: {
                titulo: "Informação atualizada",
                descricao: "Os dados apresentados foram atualizados."
            }
        };

        function fechar(manual = false) {
            clearTimeout(temporizador);

            toast.hidden = true;

            estado.textContent = manual
                ? "Mensagem encerrada manualmente."
                : "Mensagem encerrada automaticamente após 4 segundos.";
        }

        function exibir(tipo) {
            clearTimeout(temporizador);

            const mensagem = mensagens[tipo];

            titulo.textContent = mensagem.titulo;
            descricao.textContent = mensagem.descricao;
            toast.hidden = false;

            anuncio.textContent =
                `${mensagem.titulo}. ${mensagem.descricao}`;

            estado.textContent =
                "Mensagem em exibição. Encerramento automático em 4 segundos.";

            temporizador = setTimeout(() => {
                fechar();
            }, 4000);
        }

        document.querySelectorAll("[data-cv-toast]")
            .forEach(botao => {
                botao.addEventListener("click", () => {
                    exibir(botao.dataset.cvToast);
                });
            });

        obter("cv-toast-fechar")
            .addEventListener("click", () => fechar(true));

        obter("cv-restaurar-toast")
            .addEventListener("click", () => {
                clearTimeout(temporizador);
                toast.hidden = true;
                anuncio.textContent = "";
                estado.textContent =
                    "Selecione uma situação para exibir uma mensagem.";
            });
    }

    function iniciarCaixas() {
        const amostra = obter("cv-caixa-personalizavel");

        if (!amostra) return;

        const titulo = obter("cv-caixa-nome");
        const texto = obter("cv-caixa-descricao");
        const valor = obter("cv-caixa-valor");

        const cores = {
            padrao: ["#FDF8F2", "#DFD4C5", "#A0191E", "#656565"],
            vermelho: ["#A0191E", "#881519", "#FAF0E1", "#FAF0E1"],
            amarelo: ["#FAAA28", "#D49222", "#1E1E1E", "#1E1E1E"],
            amareloClaro: ["#FCE6B8", "#E5CB94", "#A0191E", "#1E1E1E"],
            laranjaClaro: ["#FBE0D3", "#E4C1AF", "#A0191E", "#1E1E1E"],
            preto: ["#1E1E1E", "#1E1E1E", "#FAF0E1", "#FAF0E1"]
        };

        function atualizarTexto() {
            obter("cv-caixa-nome-visual")
                .textContent = titulo.value.trim() || "Título";

            obter("cv-caixa-descricao-visual")
                .textContent = texto.value.trim() || "Informação complementar.";

            obter("cv-caixa-valor-visual")
                .textContent = valor.value.trim() || "0";
        }

        function atualizarCor(nome) {
            const [fundo, borda, destaque, secundario] = cores[nome];

            amostra.style.backgroundColor = fundo;
            amostra.style.borderColor = borda;

            obter("cv-caixa-nome-visual").style.color = secundario;
            obter("cv-caixa-valor-visual").style.color = destaque;
            obter("cv-caixa-descricao-visual").style.color = secundario;
            obter("cv-caixa-icone-visual").style.color = destaque;

            document.querySelectorAll("[data-cv-cor]")
                .forEach(botao => {
                    botao.setAttribute(
                        "aria-pressed",
                        String(botao.dataset.cvCor === nome)
                    );
                });

            obter("cv-caixa-cor-atual").textContent = fundo;
        }

        [titulo, texto, valor].forEach(elemento => {
            elemento.addEventListener("input", atualizarTexto);
        });

        document.querySelectorAll("[data-cv-cor]")
            .forEach(botao => {
                botao.addEventListener("click", () => {
                    atualizarCor(botao.dataset.cvCor);
                });
            });

        obter("cv-restaurar-caixa")
            .addEventListener("click", () => {
                titulo.value = "Participantes cadastrados";
                valor.value = "128";
                texto.value = "Registros referentes ao período atual.";

                atualizarTexto();
                atualizarCor("padrao");
            });

        atualizarTexto();
        atualizarCor("padrao");
    }

    function iniciarComposicao() {
        const controle = obter("cv-composicao-modo");
        const amostra = obter("cv-composicao-amostra");

        if (!controle || !amostra) return;

        const personalizacoes = [
            "cv-caixa-vermelha",
            "cv-caixa-amarela",
            "cv-caixa-laranja-clara",
            "cv-caixa-preta"
        ];

        const descricoes = {
            equilibrado: "As superfícies padronizadas predominam. As cores personalizadas destacam informações específicas.",
            monocromatico: "A composição mantém a identidade, mas apresenta poucas diferenças cromáticas entre os componentes.",
            excessivo: "A quantidade de superfícies coloridas reduz a distinção entre os elementos prioritários e os complementares.",
            disperso: "Informações sem agrupamento tornam menos evidentes os limites e as relações entre os componentes."
        };

        function atualizar() {
            const modo = controle.value;
            const caixas = amostra.querySelectorAll("[data-cv-caixa]");

            caixas.forEach((caixa, indice) => {
                caixa.classList.remove(...personalizacoes);

                caixa.style.backgroundColor = "";
                caixa.style.borderColor = "";
                caixa.style.padding = "";

                if (modo === "equilibrado" && indice === 1) {
                    caixa.classList.add("cv-caixa-vermelha");
                }

                if (modo === "excessivo") {
                    caixa.classList.add(
                        personalizacoes[indice % personalizacoes.length]
                    );
                }

                if (modo === "disperso") {
                    caixa.style.backgroundColor = "transparent";
                    caixa.style.borderColor = "transparent";
                    caixa.style.padding = "0";
                }
            });

            obter("cv-composicao-estado")
                .textContent = descricoes[modo];
        }

        controle.addEventListener("change", atualizar);

        obter("cv-restaurar-composicao")
            .addEventListener("click", () => {
                controle.value = "equilibrado";
                atualizar();
            });

        atualizar();
    }

    document.addEventListener("DOMContentLoaded", () => {
        iniciarHierarquia();
        iniciarEspacamento();
        iniciarToast();
        iniciarCaixas();
        iniciarComposicao();
    });
})();
