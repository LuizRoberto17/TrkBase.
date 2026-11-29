let total_manobras = 0
let manobras_acertadas = 0

let total_metas = 0
let metas_concluidas = 0

let id_usuario = sessionStorage.ID_USUARIO

// Só entra no painel quem fez login
if (id_usuario == undefined) {
    window.location.href = '../login.html'
} else {
    nome_usuario.innerHTML = sessionStorage.NOME_USUARIO
    carregar_manobras()
    carregar_metas()
}

// ---------- MANOBRAS ----------

// Busca no banco as manobras do usuário e mostra cada uma na tela
function carregar_manobras() {
    fetch('/manobras/listar/' + id_usuario).then(function (resposta) {
        if (resposta.ok) {
            resposta.json().then(function (manobras) {
                for (let i = 0; i < manobras.length; i++) {
                    mostrar_manobra(manobras[i].id, manobras[i].nome, manobras[i].acertada)
                }
            })
        }
    })
}

// Coloca uma manobra na lista da tela e atualiza os números
function mostrar_manobra(id, nome, acertada) {
    let classe = 'item'

    // se adicionar uma manobra, tira a mensagem de nhuma manobra
    if (total_manobras == 0) {
        lista_manobras.innerHTML = ''
    }

    total_manobras = total_manobras + 1

    if (acertada == 1) {
        classe = 'item feito'
        manobras_acertadas = manobras_acertadas + 1
    }

    lista_manobras.innerHTML = lista_manobras.innerHTML +
        '<div class="' + classe + '" id="manobra_' + id + '">' +
        '<span>' + nome + '</span>' +
        '<button onclick="acertar_manobra(' + id + ')">ACERTEI</button>' +
        '</div>'

    atualizar_painel()
}

function adicionar_manobra() {
    let nome = ipt_manobra.value

    aviso_manobra.innerHTML = ''

    if (nome == '') {
        aviso_manobra.innerHTML = '*Escolha ou digite uma manobra'
    } else {
        fetch('/manobras/cadastrar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nomeServer: nome,
                idUsuarioServer: id_usuario
            })
        }).then(function (resposta) {
            if (resposta.ok) {
                // o banco devolve o id da manobra que acabou de criar (insertId)
                resposta.json().then(function (resultado) {
                    mostrar_manobra(resultado.insertId, nome, 0)
                    ipt_manobra.value = ''
                })
            } else {
                aviso_manobra.innerHTML = '*Não foi possível salvar a manobra'
            }
        }).catch(function (erro) {
            aviso_manobra.innerHTML = '*Sem conexão com o servidor'
        })
    }
}

function acertar_manobra(numero) {
    fetch('/manobras/acertar', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            idServer: numero,
            idUsuarioServer: id_usuario
        })
    }).then(function (resposta) {
        if (resposta.ok) {
            let item = document.getElementById('manobra_' + numero)

            item.className = 'item feito'
            manobras_acertadas = manobras_acertadas + 1
            atualizar_painel()
        } else {
            aviso_manobra.innerHTML = '*Não foi possível salvar'
        }
    }).catch(function (erro) {
        aviso_manobra.innerHTML = '*Sem conexão com o servidor'
    })
}

// ---------- METAS ----------

function carregar_metas() {
    fetch('/metas/listar/' + id_usuario).then(function (resposta) {
        if (resposta.ok) {
            resposta.json().then(function (metas) {
                for (let i = 0; i < metas.length; i++) {
                    mostrar_meta(metas[i].id, metas[i].descricao, metas[i].concluida)
                }
            })
        }
    })
}

function mostrar_meta(id, descricao, concluida) {
    let classe = 'item'

    // se adionar uma meta
    if (total_metas == 0) {
        lista_metas.innerHTML = ''
    }

    total_metas = total_metas + 1

    if (concluida == 1) {
        classe = 'item feito'
        metas_concluidas = metas_concluidas + 1
    }

    lista_metas.innerHTML = lista_metas.innerHTML +
        '<div class="' + classe + '" id="meta_' + id + '">' +
        '<span>' + descricao + '</span>' +
        '<button onclick="concluir_meta(' + id + ')">CONCLUÍ</button>' +
        '</div>'

    atualizar_painel()
}

function adicionar_meta() {
    let descricao = ipt_meta.value

    aviso_meta.innerHTML = ''

    if (descricao == '') {
        aviso_meta.innerHTML = '*Escreva a sua meta'
    } else {
        fetch('/metas/cadastrar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                descricaoServer: descricao,
                idUsuarioServer: id_usuario
            })
        }).then(function (resposta) {
            if (resposta.ok) {
                resposta.json().then(function (resultado) {
                    mostrar_meta(resultado.insertId, descricao, 0)
                    ipt_meta.value = ''
                })
            } else {
                aviso_meta.innerHTML = '*Não foi possível salvar a meta'
            }
        }).catch(function (erro) {
            aviso_meta.innerHTML = '*Sem conexão com o servidor'
        })
    }
}

function concluir_meta(numero) {
    fetch('/metas/concluir', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            idServer: numero,
            idUsuarioServer: id_usuario
        })
    }).then(function (resposta) {
        if (resposta.ok) {
            let item = document.getElementById('meta_' + numero)

            item.className = 'item feito'
            metas_concluidas = metas_concluidas + 1
            atualizar_painel()
        } else {
            aviso_meta.innerHTML = '*Não foi possível salvar'
        }
    }).catch(function (erro) {
        aviso_meta.innerHTML = '*Sem conexão com o servidor'
    })
}

// ---------- NÚMEROS E BARRA ----------

// Atualiza o painel
function atualizar_painel() {
    let total = total_manobras + total_metas
    let feitas = manobras_acertadas + metas_concluidas
    let porcentagem = 0

    if (total > 0) {
        porcentagem = (feitas / total * 100).toFixed(0)
    }

    num_acertadas.innerHTML = manobras_acertadas
    num_treinando.innerHTML = total_manobras - manobras_acertadas
    num_metas.innerHTML = metas_concluidas + '/' + total_metas
    texto_progresso.innerHTML = porcentagem + '%'
    barra.innerHTML = '<div class="barra-cheia" style="width: ' + porcentagem + '%"></div>'
}
