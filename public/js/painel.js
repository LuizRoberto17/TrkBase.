let idUsuario = sessionStorage.ID_USUARIO;
let nomeUsuario = sessionStorage.NOME_USUARIO;

let catalogo = [
    { nome: "Remada e Equilíbrio", dif: "Iniciante", pts: 1 },
    { nome: "Ollie", dif: "Iniciante", pts: 1 },
    { nome: "Manual", dif: "Iniciante", pts: 1 },
    { nome: "Drop-in", dif: "Iniciante", pts: 1 },
    { nome: "Shove-it", dif: "Intermediário", pts: 2 },
    { nome: "Kickflip", dif: "Intermediário", pts: 2 },
    { nome: "Heelflip", dif: "Intermediário", pts: 2 },
    { nome: "50-50", dif: "Intermediário", pts: 2 },
    { nome: "Boardslide", dif: "Intermediário", pts: 2 },
    { nome: "Tre Flip", dif: "Avançado", pts: 3 },
    { nome: "Hardflip", dif: "Avançado", pts: 3 },
    { nome: "Impossible", dif: "Avançado", pts: 3 }
];

let rankings = [
    { nivel: "LVL 1", nome: "Iniciante", min: 0, max: 5, prox: 6 },
    { nivel: "LVL 2", nome: "Intermediário", min: 6, max: 13, prox: 14 },
    { nivel: "LVL 3", nome: "Avançado", min: 14, max: 21, prox: 22 },
    { nivel: "LVL 4", nome: "Lenda", min: 22, max: null, prox: null }
];

let cores = { "Iniciante": "#ffd400", "Intermediário": "#ff5500", "Avançado": "#eb352f" };
let sufixos = { "Iniciante": "iniciante", "Intermediário": "intermediario", "Avançado": "avancado" };
let niveis = ["Iniciante", "Intermediário", "Avançado"];

let manobrasUser = [];
let graficoRosca = null;

function infoCatalogo(nome) {
    for (let i = 0; i < catalogo.length; i++) {
        if (catalogo[i].nome.toLowerCase() === String(nome || "").toLowerCase()) return catalogo[i];
    }
    return { nome: nome, dif: "Iniciante", pts: 1 };
}

function carregarPainel() {
    idUsuario = sessionStorage.ID_USUARIO;
    nomeUsuario = sessionStorage.NOME_USUARIO;

    if (!idUsuario) {
        window.location = "../login.html";
        return;
    }

    let bUsuario = document.getElementById("b_usuario");
    if (bUsuario && nomeUsuario) {
        bUsuario.innerHTML = nomeUsuario;
    }

    buscarManobras();
    buscarMetas();
}

function sair() {
    sessionStorage.clear();
    window.location = "../login.html";
}

function buscarManobras() {
    fetch(`/manobras/listar/${idUsuario}`)
        .then(function (r) { return r.status === 204 ? [] : r.json(); })
        .then(function (dados) {
            manobrasUser = [];
            for (let i = 0; i < dados.length; i++) {
                let d = dados[i];
                let info = infoCatalogo(d.nome);
                manobrasUser.push({
                    id: d.id,
                    nome: d.nome || info.nome,
                    dif: d.dificuldade || info.dif,
                    pts: Number(d.pontos) || info.pts,
                    acertada: d.acertada
                });
            }
            mostrarManobras();
            atualizarTudo();
        })
        .catch(function (e) {
            console.log("Erro listar manobras:", e);
            manobrasUser = [];
            mostrarManobras();
            atualizarTudo();
        });
}

function cadastrarManobra() {
    let nome = document.getElementById("select_manobra").value;
    let erro = document.getElementById("erro_manobra");
    erro.innerHTML = "";
    if (!nome) { erro.innerHTML = "Escolha uma manobra primeiro."; return; }

    fetch("/manobras/cadastrar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nomeServer: nome, idUsuarioServer: idUsuario })
    }).then(function (r) {
        if (r.ok) { document.getElementById("select_manobra").value = ""; buscarManobras(); }
        else r.text().then(function (t) { erro.innerHTML = t; });
    }).catch(function (e) { console.log("Erro cadastrar manobra:", e); });
}

function alternarAcerto(id, statusAtual) {
    let novoStatus = statusAtual === "sim" ? "nao" : "sim";
    let erro = document.getElementById("erro_manobra");
    erro.innerHTML = "";

    fetch("/manobras/acertar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            idServer: id,
            idUsuarioServer: idUsuario,
            acertadaServer: novoStatus
        })
    }).then(function (r) {
        if (r.ok) buscarManobras();
        else r.text().then(function (t) { erro.innerHTML = t || "Erro ao atualizar manobra."; });
    }).catch(function (e) { console.log("Erro alternar acerto:", e); });
}

function removerManobra(id) {
    let erro = document.getElementById("erro_manobra");
    erro.innerHTML = "";

    fetch("/manobras/remover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            idServer: id,
            idUsuarioServer: idUsuario
        })
    }).then(function (r) {
        if (r.ok) buscarManobras();
        else r.text().then(function (t) { erro.innerHTML = t || "Erro ao remover manobra."; });
    }).catch(function (e) { console.log("Erro remover manobra:", e); });
}

function mostrarManobras() {
    let div = document.getElementById("lista_manobras");
    div.innerHTML = "";
    if (!manobrasUser.length) { div.innerHTML = `<p class="vazio">Nenhuma manobra cadastrada ainda.</p>`; return; }

    for (let i = 0; i < manobrasUser.length; i++) {
        let m = manobrasUser[i];
        let ok = m.acertada === "sim";
        let cor = cores[m.dif] || "#ff5500";
        let txtBotao = ok ? "DESMARCAR" : "ACERTEI";
        let ptsTxt = ok ? `<span>+${m.pts} PTS</span>` : "";

        div.innerHTML += `
            <div class="item">
                <div class="item-info">
                    <span class="${ok ? "feito" : ""}">${m.nome}</span>
                    <span class="etiqueta-dificuldade" style="background-color:${cor};">${m.dif} · ${m.pts}PT</span>
                </div>
                <div class="acoes-item">
                    ${ptsTxt}
                    <button type="button" onclick="alternarAcerto(${m.id}, '${m.acertada}')">${txtBotao}</button>
                    <button type="button" class="btn-remover" onclick="removerManobra(${m.id})">TIRAR</button>
                </div>
            </div>`;
    }
}

function atualizarTudo() {
    let feitas = 0, pts = 0;
    let totais = { "Iniciante": 4, "Intermediário": 5, "Avançado": 3 };
    let acertos = { "Iniciante": 0, "Intermediário": 0, "Avançado": 0 };

    for (let i = 0; i < manobrasUser.length; i++) {
        let m = manobrasUser[i];
        if (m.acertada === "sim") {
            feitas++;
            pts += m.pts;
            if (acertos[m.dif] !== undefined) acertos[m.dif] += 1;
        }
    }

    document.getElementById("qtd_manobras").innerHTML = manobrasUser.length;
    document.getElementById("qtd_acertadas").innerHTML = feitas;
    document.getElementById("total_pontos").innerHTML = pts;

    let atual = rankings[0];
    for (let i = 0; i < rankings.length; i++) {
        if (pts >= rankings[i].min) {
            atual = rankings[i];
        }
    }

    let pctRank = 100;
    let txtRank = "RANK MÁXIMO";
    if (atual.prox !== null) {
        let faixa = atual.prox - atual.min;
        pctRank = Math.min(100, Math.round(((pts - atual.min) / faixa) * 100));
        txtRank = `${pts} / ${atual.prox} PTS PARA PRÓXIMO`;
    }

    document.getElementById("rank_usuario").innerHTML = atual.nome.toUpperCase();
    document.getElementById("badge_rank").innerHTML = atual.nivel;
    document.getElementById("barra_rank").style.width = `${pctRank}%`;
    document.getElementById("texto_rank").innerHTML = txtRank;

    let divRanks = document.getElementById("lista_rankings");
    if (divRanks) {
        divRanks.innerHTML = "";
        for (let i = 0; i < rankings.length; i++) {
            let r = rankings[i];
            let faixaTexto = r.max !== null ? `${r.min} - ${r.max} pts` : `${r.min}+ pts`;
            let marcaAtual = r.nome === atual.nome ? " <strong>(Atual)</strong>" : "";
            divRanks.innerHTML += `<div class="item"><span>${r.nivel} · ${r.nome}${marcaAtual}</span><span>${faixaTexto}</span></div>`;
        }
    }

    let pctGeral = catalogo.length > 0 ? Math.round((feitas / catalogo.length) * 100) : 0;
    document.getElementById("pct_geral").innerHTML = `${pctGeral}%`;
    document.getElementById("barra_geral").style.width = `${pctGeral}%`;

    let divBarras = document.getElementById("progresso_dificuldade");
    let divMapa = document.getElementById("mapa_manobras");
    divBarras.innerHTML = "";
    divMapa.innerHTML = "";

    for (let i = 0; i < niveis.length; i++) {
        let nv = niveis[i];
        let totalNv = totais[nv] || 1;
        let pct = Math.round((acertos[nv] / totalNv) * 100);
        let cor = cores[nv] || "#ff5500";
        let sufixo = sufixos[nv] || "iniciante";

        divBarras.innerHTML += `
            <div class="nivel-barra-box">
                <div class="nivel-topo"><span>${nv}</span><span>${acertos[nv]}/${totalNv} (${pct}%)</span></div>
                <div class="barra"><div class="barra-cheia" style="width:${pct}%;background-color:${cor};"></div></div>
            </div>`;

        let chips = "";
        for (let j = 0; j < catalogo.length; j++) {
            if (catalogo[j].dif !== nv) continue;
            let cls = "chip-manobra";
            for (let k = 0; k < manobrasUser.length; k++) {
                if (manobrasUser[k].nome.toLowerCase() === catalogo[j].nome.toLowerCase()) {
                    if (manobrasUser[k].acertada === "sim") { cls = `chip-manobra chip-acertada-${sufixo}`; break; }
                    cls = `chip-manobra chip-treinando-${sufixo}`;
                }
            }
            chips += `<span class="${cls}">${catalogo[j].nome}</span>`;
        }
        divMapa.innerHTML += `<div class="mapa-linha"><span class="mapa-nivel-nome">${nv}</span><div class="mapa-chips">${chips}</div></div>`;
    }

    atualizarRosca();
}

function atualizarRosca() {
    let canvas = document.getElementById("grafico_rosca");
    if (!canvas || typeof Chart === "undefined") return;
    let filtro = document.getElementById("filtro_rosca").value;
    let qtd = { "Iniciante": 0, "Intermediário": 0, "Avançado": 0 };

    for (let i = 0; i < manobrasUser.length; i++) {
        let m = manobrasUser[i];
        if ((filtro === "cadastradas" || m.acertada === "sim") && qtd[m.dif] !== undefined) qtd[m.dif] += 1;
    }

    let dados = [qtd["Iniciante"], qtd["Intermediário"], qtd["Avançado"]];
    if (graficoRosca) { graficoRosca.data.datasets[0].data = dados; graficoRosca.update(); return; }

    graficoRosca = new Chart(canvas, {
        type: "doughnut",
        data: { labels: niveis, datasets: [{ data: dados, backgroundColor: [cores.Iniciante, cores.Intermediário, cores.Avançado], borderWidth: 0 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "right", labels: { color: "#ffffff" } } } }
    });
}

function buscarMetas() {
    fetch(`/metas/listar/${idUsuario}`)
        .then(function (r) { return r.status === 204 ? [] : r.json(); })
        .then(function (metas) {
            let div = document.getElementById("lista_metas");
            div.innerHTML = "";
            if (!metas.length) { div.innerHTML = `<p class="vazio">Nenhuma meta criada ainda.</p>`; return; }
            for (let i = 0; i < metas.length; i++) {
                let ok = metas[i].concluida === "sim";
                let acao = ok ? `<span>CONCLUÍDA</span>` : `<button type="button" onclick="concluirMeta(${metas[i].id})">CONCLUIR</button>`;
                div.innerHTML += `<div class="item"><span class="${ok ? "feito" : ""}">${metas[i].descricao}</span>${acao}</div>`;
            }
        }).catch(function (e) {
            console.log("Erro listar metas:", e);
            let div = document.getElementById("lista_metas");
            if (div) div.innerHTML = `<p class="vazio">Nenhuma meta criada ainda.</p>`;
        });
}

function cadastrarMeta() {
    let input = document.getElementById("input_meta");
    let erro = document.getElementById("erro_meta");
    erro.innerHTML = "";
    if (!input.value.trim()) { erro.innerHTML = "Digite uma meta antes de salvar."; return; }

    fetch("/metas/cadastrar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ descricaoServer: input.value, idUsuarioServer: idUsuario })
    }).then(function (r) {
        if (r.ok) { input.value = ""; buscarMetas(); }
        else erro.innerHTML = "Não foi possível salvar a meta.";
    }).catch(function (e) { console.log("Erro cadastrar meta:", e); });
}

function concluirMeta(id) {
    fetch("/metas/concluir", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idServer: id, idUsuarioServer: idUsuario })
    }).then(function (r) { if (r.ok) buscarMetas(); })
        .catch(function (e) { console.log("Erro concluir meta:", e); });
}