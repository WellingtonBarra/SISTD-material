
(() => {
    const obter = id => document.getElementById(id);
    const todos = (seletor, raiz = document) =>
        Array.from(raiz.querySelectorAll(seletor));

    const informar = (id, texto) => {
        const elemento = obter(id);
        if (elemento) elemento.textContent = texto;
    };

    function iniciarLogica() {
        const form = obter("iv-logica-form");
        if (!form) return;

        const etapas = todos("[data-iv-passo]", form);
        let atual = 0;

        function atualizar() {
            etapas.forEach((etapa, i) => {
                etapa.hidden = i !== atual;
            });

            todos("[data-iv-etapa]").forEach((etapa, i) => {
                etapa.classList.toggle("ativa", i === atual);

                if (i === atual) {
                    etapa.setAttribute("aria-current", "step");
                } else {
                    etapa.removeAttribute("aria-current");
                }
            });

            obter("iv-logica-voltar").hidden = atual === 0;
            obter("iv-logica-avancar").hidden =
                atual === etapas.length - 1;

            obter("iv-logica-concluir").hidden =
                atual !== etapas.length - 1;

            informar(
                "iv-logica-revisao",
                `Atividade: ${obter("iv-logica-nome").value}. ` +
                `Modalidade: ${obter("iv-logica-tipo").value}. ` +
                `Vagas: ${obter("iv-logica-vagas").value}.`
            );
        }

        function validarEtapa() {
            return todos(
                "input, select, textarea",
                etapas[atual]
            ).every(campo => campo.reportValidity());
        }

        obter("iv-logica-avancar").onclick = () => {
            if (!validarEtapa()) return;
            atual++;
            atualizar();
        };

        obter("iv-logica-voltar").onclick = () => {
            atual--;
            atualizar();
        };

        form.addEventListener("submit", evento => {
            evento.preventDefault();

            if (atual < etapas.length - 1) {
                obter("iv-logica-avancar").click();
                return;
            }

            informar(
                "iv-logica-resultado",
                "Preenchimento concluído. Nenhum dado foi enviado."
            );
        });

        obter("iv-logica-restaurar").onclick = () => {
            form.reset();
            atual = 0;
            informar("iv-logica-resultado", "");
            atualizar();
        };

        atualizar();
    }

    function iniciarPsicologia() {
        const controle = obter("iv-psicologia-modo");
        const demo = obter("iv-psicologia-demo");

        if (!controle || !demo) return;

        const descricoes = {
            correta:
                "A ação principal recebe destaque, enquanto a alternativa permanece acessível.",
            invertida:
                "A ação de cancelamento recebe destaque desproporcional em relação à finalidade da atividade.",
            uniforme:
                "As ações competem entre si porque possuem a mesma intensidade visual.",
            dispersa:
                "O afastamento excessivo enfraquece a relação entre os dados e as ações."
        };

        function atualizar() {
            demo.classList.remove(
                "invertida",
                "uniforme",
                "dispersa"
            );

            if (controle.value !== "correta") {
                demo.classList.add(controle.value);
            }

            informar(
                "iv-psicologia-estado",
                descricoes[controle.value]
            );
        }

        controle.onchange = atualizar;

        todos("[data-iv-psico-acao]", demo)
            .forEach(botao => {
                botao.onclick = () => {
                    informar(
                        "iv-psicologia-resultado",
                        `Ação escolhida: ${botao.textContent.trim()}.`
                    );
                };
            });

        atualizar();
    }

    function iniciarBotoes() {
        const texto = obter("iv-botao-texto");
        const tipo = obter("iv-botao-tipo");
        const estado = obter("iv-botao-desabilitado");
        const simbolo = obter("iv-botao-simbolo");
        const amostra = obter("iv-botao-amostra");

        if (!amostra) return;

        function atualizar() {
            amostra.className =
                `iv-botao iv-${tipo.value}`;

            amostra.disabled = estado.checked;

            obter("iv-botao-texto-visual").textContent =
                texto.value.trim() || "Ação";

            obter("iv-botao-icone-visual").hidden =
                !simbolo.checked;

            informar(
                "iv-botao-resultado",
                estado.checked
                    ? "O botão encontra-se indisponível."
                    : "O botão está disponível para interação."
            );
        }

        texto.oninput = atualizar;
        tipo.onchange = atualizar;
        estado.onchange = atualizar;
        simbolo.onchange = atualizar;

        amostra.onclick = () => {
            informar(
                "iv-botao-resultado",
                `Ação executada: ${texto.value.trim() || "Ação"}.`
            );
        };

        obter("iv-botao-restaurar").onclick = () => {
            texto.value = "Salvar registro";
            tipo.value = "primario";
            estado.checked = false;
            simbolo.checked = true;
            atualizar();
        };

        atualizar();
    }

    function iniciarModal() {
        const sobreposicao = obter("iv-modal-sobreposicao");
        const modal = obter("iv-modal-janela");

        if (!sobreposicao || !modal) return;

        const sidebar = obter("iv-modal-sidebar");
        const cabecalho = obter("iv-modal-cabecalho");
        const conteudo = obter("iv-modal-fundo");
        const abrir = obter("iv-modal-abrir");
        const form = obter("iv-modal-form");
        const aviso = obter("iv-modal-aviso");

        let alterado = false;

        function abrirModal() {
            sobreposicao.hidden = false;

            sidebar.inert = true;
            cabecalho.inert = true;
            conteudo.inert = true;

            alterado = false;
            aviso.hidden = true;

            obter("iv-modal-nome").focus();
        }

        function fecharModal() {
            sobreposicao.hidden = true;

            sidebar.inert = false;
            cabecalho.inert = false;
            conteudo.inert = false;

            form.reset();
            alterado = false;
            aviso.hidden = true;

            abrir.focus({ preventScroll: true });
        }

        function solicitarSaida() {
            if (!alterado) {
                fecharModal();
                return;
            }

            aviso.hidden = false;
            obter("iv-modal-continuar").focus();
        }

        abrir.onclick = abrirModal;

        obter("iv-modal-voltar").onclick = solicitarSaida;
        obter("iv-modal-cancelar").onclick = solicitarSaida;

        obter("iv-modal-descartar").onclick = () => {
            fecharModal();

            informar(
                "iv-modal-resultado",
                "Preenchimento descartado."
            );
        };

        obter("iv-modal-continuar").onclick = () => {
            aviso.hidden = true;
            obter("iv-modal-nome").focus();
        };

        form.addEventListener("input", () => {
            alterado = true;
        });

        form.addEventListener("submit", evento => {
            evento.preventDefault();

            const nome =
                obter("iv-modal-nome").value.trim();

            fecharModal();

            informar(
                "iv-modal-resultado",
                `Registro de "${nome}" concluído na demonstração.`
            );
        });

        document.addEventListener("keydown", evento => {
            if (sobreposicao.hidden) return;

            if (evento.key === "Escape") {
                evento.preventDefault();
                solicitarSaida();
                return;
            }

            if (evento.key !== "Tab") return;

            const elementos = todos(
                "button, input, select, textarea, a[href], [tabindex]",
                modal
            ).filter(elemento =>
                !elemento.disabled &&
                elemento.tabIndex >= 0 &&
                elemento.getClientRects().length > 0
            );

            if (!elementos.length) return;

            const primeiro = elementos[0];
            const ultimo = elementos[elementos.length - 1];

            if (
                evento.shiftKey &&
                document.activeElement === primeiro
            ) {
                evento.preventDefault();
                ultimo.focus();
            } else if (
                !evento.shiftKey &&
                document.activeElement === ultimo
            ) {
                evento.preventDefault();
                primeiro.focus();
            }
        });
    }

    function iniciarCampos() {
        const form = obter("iv-campos-form");

        if (!form) return;

        const descricao = obter("iv-campo-descricao");
        const contador = obter("iv-campo-contador");

        function atualizarContador() {
            contador.textContent =
                `${descricao.value.length}/200 caracteres`;
        }

        descricao.oninput = atualizarContador;

        form.addEventListener("submit", evento => {
            evento.preventDefault();

            const dados = new FormData(form);
            const partes = [];

            dados.forEach((valor, chave) => {
                if (valor) partes.push(`${chave}: ${valor}`);
            });

            informar(
                "iv-campos-resultado",
                partes.join(" · ") || "Nenhuma informação preenchida."
            );
        });

        form.addEventListener("reset", () => {
            setTimeout(atualizarContador, 0);
            informar("iv-campos-resultado", "");
        });

        atualizarContador();
    }

    function iniciarSeletores() {
        const form = obter("iv-seletores-form");

        if (!form) return;

        function atualizar() {
            const dados = new FormData(form);

            const modalidade =
                dados.get("modalidade") || "Não selecionada";

            const atividades =
                dados.getAll("atividade");

            const comunidade =
                dados.get("comunidade") || "Não selecionada";

            informar(
                "iv-seletores-resultado",
                `Modalidade: ${modalidade}. ` +
                `Atividades: ${atividades.length ? atividades.join(", ") : "Nenhuma"}. ` +
                `Comunidade: ${comunidade}.`
            );
        }

        form.addEventListener("change", atualizar);

        form.addEventListener("submit", evento => {
            evento.preventDefault();
            atualizar();
        });

        form.addEventListener("reset", () => {
            setTimeout(atualizar, 0);
        });

        atualizar();
    }

    function iniciarArquivos() {
        const entrada = obter("iv-arquivos-entrada");
        const lista = obter("iv-arquivos-lista");

        if (!entrada || !lista) return;

        const area = obter("iv-arquivos-area");
        const erro = obter("iv-arquivos-erro");
        const progresso = obter("iv-arquivos-progresso");
        const simular = obter("iv-arquivos-simular");

        let arquivos = [];
        let urls = [];
        let temporizador = null;

        const formatos = [
            "application/pdf",
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        function liberarURLs() {
            urls.forEach(url => URL.revokeObjectURL(url));
            urls = [];
        }

        function interromperSimulacao() {
            clearInterval(temporizador);
            progresso.value = 0;
            progresso.hidden = true;
        }

        function renderizar() {
            liberarURLs();
            lista.replaceChildren();

            arquivos.forEach((arquivo, indice) => {
                const item = document.createElement("div");
                item.className = "iv-arquivo-item";

                if (arquivo.type.startsWith("image/")) {
                    const imagem = document.createElement("img");
                    const url = URL.createObjectURL(arquivo);

                    urls.push(url);

                    imagem.src = url;
                    imagem.className = "iv-miniatura";
                    imagem.alt = "Prévia do arquivo selecionado";

                    item.append(imagem);
                } else {
                    const icone = document.createElement("span");
                    icone.className = "material-symbols-rounded";
                    icone.textContent = "picture_as_pdf";

                    item.append(icone);
                }

                const info = document.createElement("div");
                info.className = "iv-arquivo-info";

                const nome = document.createElement("span");
                nome.className = "iv-arquivo-nome";
                nome.textContent = arquivo.name;

                const tamanho = document.createElement("span");
                tamanho.className = "iv-menor";
                tamanho.textContent =
                    `${(arquivo.size / 1024).toFixed(1)} KB · Selecionado`;

                info.append(nome, tamanho);

                const remover = document.createElement("button");
                remover.type = "button";
                remover.className = "iv-botao iv-terciario";
                remover.textContent = "Remover";

                remover.onclick = () => {
                    interromperSimulacao();
                    arquivos.splice(indice, 1);
                    renderizar();
                };

                item.append(info, remover);
                lista.append(item);
            });

            simular.disabled = arquivos.length === 0;

            informar(
                "iv-arquivos-resultado",
                `${arquivos.length} arquivo(s) selecionado(s). Nenhum envio realizado.`
            );
        }

        function selecionar(novos) {
            interromperSimulacao();
            erro.textContent = "";

            const erros = [];

            Array.from(novos).forEach(arquivo => {
                if (!formatos.includes(arquivo.type)) {
                    erros.push(`${arquivo.name}: formato não aceito.`);
                    return;
                }

                if (arquivo.size > 10 * 1024 * 1024) {
                    erros.push(`${arquivo.name}: excede 10 MB.`);
                    return;
                }

                const duplicado = arquivos.some(item =>
                    item.name === arquivo.name &&
                    item.size === arquivo.size &&
                    item.lastModified === arquivo.lastModified
                );

                if (duplicado) return;

                if (arquivos.length >= 5) {
                    erros.push("Limite de cinco arquivos atingido.");
                    return;
                }

                arquivos.push(arquivo);
            });

            erro.textContent = erros.join(" ");
            entrada.value = "";
            renderizar();
        }

        entrada.onchange = () => selecionar(entrada.files);

        area.addEventListener("dragover", evento => {
            evento.preventDefault();
            area.classList.add("arrastando");
        });

        area.addEventListener("dragleave", () => {
            area.classList.remove("arrastando");
        });

        area.addEventListener("drop", evento => {
            evento.preventDefault();
            area.classList.remove("arrastando");
            selecionar(evento.dataTransfer.files);
        });

        simular.onclick = () => {
            interromperSimulacao();

            progresso.hidden = false;
            simular.disabled = true;

            informar(
                "iv-arquivos-resultado",
                "Simulação de transferência em andamento."
            );

            temporizador = setInterval(() => {
                progresso.value += 5;

                if (progresso.value >= 100) {
                    clearInterval(temporizador);
                    simular.disabled = false;

                    informar(
                        "iv-arquivos-resultado",
                        "Simulação concluída. Nenhum arquivo foi enviado a um servidor."
                    );
                }
            }, 100);
        };

        obter("iv-arquivos-limpar").onclick = () => {
            interromperSimulacao();
            arquivos = [];
            erro.textContent = "";
            renderizar();
        };

        window.addEventListener("pagehide", liberarURLs);

        renderizar();
    }

    function iniciarLocalizacao() {
        const mapa = obter("iv-mapa");
        const latitude = obter("iv-latitude");
        const longitude = obter("iv-longitude");
        const marcador = obter("iv-marcador");
        const form = obter("iv-localizacao-form");

        if (!mapa || !form) return;

        const limite = {
            norte: -3,
            sul: -5,
            oeste: -50,
            leste: -48
        };

        function atualizarMarcador() {
            const lat = Number(latitude.value);
            const lon = Number(longitude.value);

            if (
                !latitude.value ||
                !longitude.value ||
                !Number.isFinite(lat) ||
                !Number.isFinite(lon) ||
                lat < -90 || lat > 90 ||
                lon < -180 || lon > 180
            ) {
                marcador.hidden = true;

                informar(
                    "iv-localizacao-resultado",
                    "Informe coordenadas válidas."
                );

                return false;
            }

            const x =
                (lon - limite.oeste) /
                (limite.leste - limite.oeste) * 600;

            const y =
                (limite.norte - lat) /
                (limite.norte - limite.sul) * 360;

            const visivel =
                x >= 0 && x <= 600 &&
                y >= 0 && y <= 360;

            marcador.hidden = !visivel;

            marcador.setAttribute(
                "transform",
                `translate(${x} ${y})`
            );

            informar(
                "iv-localizacao-resultado",
                `Latitude: ${lat.toFixed(6)} · ` +
                `Longitude: ${lon.toFixed(6)}. ` +
                (visivel
                    ? "Marcador exibido na área esquemática."
                    : "Coordenadas fora da área esquemática.")
            );

            return true;
        }

        mapa.addEventListener("click", evento => {
            const matriz = mapa.getScreenCTM();

            if (!matriz) return;

            const ponto = mapa.createSVGPoint();
            ponto.x = evento.clientX;
            ponto.y = evento.clientY;

            const local =
                ponto.matrixTransform(matriz.inverse());

            if (
                local.x < 0 || local.x > 600 ||
                local.y < 0 || local.y > 360
            ) return;

            longitude.value = (
                limite.oeste +
                local.x / 600 *
                (limite.leste - limite.oeste)
            ).toFixed(6);

            latitude.value = (
                limite.norte -
                local.y / 360 *
                (limite.norte - limite.sul)
            ).toFixed(6);

            atualizarMarcador();
        });

        latitude.oninput = atualizarMarcador;
        longitude.oninput = atualizarMarcador;

        form.addEventListener("submit", evento => {
            evento.preventDefault();

            if (!atualizarMarcador()) return;

            const referencia =
                obter("iv-local-referencia").value.trim();

            informar(
                "iv-localizacao-resultado",
                `Localização selecionada: ${latitude.value}, ` +
                `${longitude.value}. ` +
                `Referência: ${referencia || "Não informada"}. ` +
                "Demonstração local, sem registro em servidor."
            );
        });

        obter("iv-localizacao-restaurar").onclick = () => {
            form.reset();
            atualizarMarcador();
        };

        atualizarMarcador();
    }

    function definirErro(campo, mensagem) {
        campo.setAttribute(
            "aria-invalid",
            mensagem ? "true" : "false"
        );

        const erro =
            campo.form?.querySelector(
                `[data-iv-erro="${campo.id}"]`
            );

        if (erro) erro.textContent = mensagem;
    }

    function mensagemValidacao(campo) {
        const valor = campo.value.trim();

        if (campo.required && !valor) {
            return "Preencha este campo.";
        }

        if (campo.validity.typeMismatch) {
            return "Informe um valor no formato solicitado.";
        }

        if (campo.validity.tooShort) {
            return `Informe pelo menos ${campo.minLength} caracteres.`;
        }

        if (campo.validity.badInput) {
            return "Informe um valor numérico válido.";
        }

        if (campo.validity.rangeUnderflow) {
            return `O valor mínimo permitido é ${campo.min}.`;
        }

        if (campo.validity.rangeOverflow) {
            return `O valor máximo permitido é ${campo.max}.`;
        }

        if (!campo.validity.valid) {
            return "Verifique a informação apresentada.";
        }

        return "";
    }

    function validarFormulario(form) {
        const campos = todos(
            "input:not([type=checkbox]):not([type=radio]), select, textarea",
            form
        ).filter(campo => !campo.disabled);

        let primeiro = null;

        campos.forEach(campo => {
            const erro = mensagemValidacao(campo);

            definirErro(campo, erro);

            if (erro && !primeiro) primeiro = campo;
        });

        if (primeiro) primeiro.focus();

        return !primeiro;
    }

    function iniciarValidacao() {
        const form = obter("iv-validacao-form");

        if (!form) return;

        todos("input, select, textarea", form)
            .forEach(campo => {
                campo.addEventListener("input", () => {
                    if (
                        campo.getAttribute("aria-invalid") === "true"
                    ) {
                        definirErro(
                            campo,
                            mensagemValidacao(campo)
                        );
                    }
                });
            });

        form.addEventListener("submit", evento => {
            evento.preventDefault();

            const valido = validarFormulario(form);

            informar(
                "iv-validacao-resultado",
                valido
                    ? "Informações válidas. Registro simulado com sucesso."
                    : "Existem informações que precisam ser corrigidas."
            );
        });

        form.addEventListener("reset", () => {
            todos("input, select, textarea", form)
                .forEach(campo => definirErro(campo, ""));

            informar("iv-validacao-resultado", "");
        });
    }

    function iniciarFormularioCompleto() {
        const form = obter("iv-form-completo");

        if (!form) return;

        const revisao = obter("iv-form-revisao");
        const campos = obter("iv-form-campos");
        const resumo = obter("iv-form-resumo");

        function montarResumo() {
            resumo.replaceChildren();

            const dados = new FormData(form);

            dados.forEach((valor, chave) => {
                const grupo = document.createElement("div");
                const titulo = document.createElement("dt");
                const texto = document.createElement("dd");

                titulo.textContent = chave;
                texto.textContent = valor || "Não informado";

                grupo.append(titulo, texto);
                resumo.append(grupo);
            });
        }

        form.addEventListener("submit", evento => {
            evento.preventDefault();

            if (!validarFormulario(form)) {
                informar(
                    "iv-form-resultado",
                    "Revise os campos indicados antes de continuar."
                );

                return;
            }

            montarResumo();

            campos.hidden = true;
            revisao.hidden = false;

            informar("iv-form-resultado", "");

            obter("iv-form-editar").focus();
        });

        obter("iv-form-editar").onclick = () => {
            revisao.hidden = true;
            campos.hidden = false;

            obter("iv-form-nome").focus();
        };

        obter("iv-form-confirmar").onclick = () => {
            informar(
                "iv-form-resultado",
                "Cadastro concluído na demonstração. Nenhuma informação foi armazenada ou enviada."
            );

            revisao.hidden = true;
            campos.hidden = false;

            form.reset();
        };

        form.addEventListener("reset", () => {
            todos("input, select, textarea", form)
                .forEach(campo => definirErro(campo, ""));

            campos.hidden = false;
            revisao.hidden = true;
        });

        todos("input, textarea, select", form)
            .forEach(campo => {
                campo.addEventListener("input", () => {
                    if (
                        campo.getAttribute("aria-invalid") === "true"
                    ) {
                        definirErro(
                            campo,
                            mensagemValidacao(campo)
                        );
                    }
                });
            });
    }

    document.addEventListener("DOMContentLoaded", () => {
        iniciarLogica();
        iniciarPsicologia();
        iniciarBotoes();
        iniciarModal();
        iniciarCampos();
        iniciarSeletores();
        iniciarArquivos();
        iniciarLocalizacao();
        iniciarValidacao();
        iniciarFormularioCompleto();
    });
})();
