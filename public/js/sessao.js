// Troca o botão ENTRAR pelos botões de quem já fez login
function validar_sessao() {
    let id = sessionStorage.ID_USUARIO

    
    if (id != undefined) {
        area_usuario.innerHTML =
            '<img class="avatar" src="/assets/imgs/avatar.png" alt="">' +
            '<a href="/dashboard/painel.html" class="entrar">MEU PAINEL</a>' +
            '<button class="sair" onclick="sair()">SAIR</button>'
    }
}

// Apaga os dados do login e volta para a página inicial
function sair() {
    sessionStorage.clear()
    window.location.href = '/Index-TrkBs.html'
}

validar_sessao()