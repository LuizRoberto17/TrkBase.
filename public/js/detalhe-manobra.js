let manobraAtual = "remada";

function iniciarManobra() {
    let nomeManobra = document.body.getAttribute("data-manobra");
    if (nomeManobra) {
        manobraAtual = nomeManobra;
    }
    mudarBase("regular");
}

function mudarBase(base) {
    let img = document.getElementById("img_base");
    let t1 = document.getElementById("titulo_pe1");
    let t2 = document.getElementById("titulo_pe2");

    if (base === "regular") {
        img.src = "../assets/manobras/" + manobraAtual + "-regular.png";
        t1.innerHTML = "PÉ DA FRENTE · ESQUERDO";
        t2.innerHTML = "PÉ DE TRÁS · DIREITO";

        document.getElementById("btn_regular").className = "ativo";
        document.getElementById("btn_goofy").className = "";
    } else {
        img.src = "../assets/manobras/" + manobraAtual + "-goofy.png";
        t1.innerHTML = "PÉ DA FRENTE · DIREITO";
        t2.innerHTML = "PÉ DE TRÁS · ESQUERDO";

        document.getElementById("btn_regular").className = "";
        document.getElementById("btn_goofy").className = "ativo";
    }
}