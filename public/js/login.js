function fazer_login() {
    let tudo_certo = true

    aviso_email.innerHTML = ''
    aviso_senha.innerHTML = ''

    // E-mail
    if (campo_email.value == '') {
        aviso_email.innerHTML = '*Preencha seu e-mail'
        tudo_certo = false
    } else if (campo_email.value.includes('@') == false || campo_email.value.includes('.') == false) {
        aviso_email.innerHTML = '*E-mail inválido'
        tudo_certo = false
    }

    // Senha
    if (campo_senha.value == '') {
        aviso_senha.innerHTML = '*Preencha sua senha'
        tudo_certo = false
    }

    // Se estiver tudo certo, pergunta para a API se o login existe
    if (tudo_certo == true) {
        fetch('/usuarios/autenticar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                emailServer: campo_email.value,
                senhaServer: campo_senha.value
            })
        }).then(function (resposta) {
            if (resposta.ok) {
                // guarda quem entrou, para o painel usar depois
                resposta.json().then(function (usuario) {
                    sessionStorage.EMAIL_USUARIO = usuario.email
                    sessionStorage.NOME_USUARIO = usuario.nome
                    sessionStorage.ID_USUARIO = usuario.id
                    window.location.href = 'dashboard/painel.html'
                })
            } else if (resposta.status == 403) {
                aviso_senha.innerHTML = '*E-mail e/ou senha inválidos'
            } else {
                aviso_senha.innerHTML = '*Não foi possível entrar'
            }
        }).catch(function (erro) {
            aviso_senha.innerHTML = '*Sem conexão com o servidor'
        })
    }
}