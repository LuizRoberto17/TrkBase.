# TrkBase. | SbTrickBase

Plataforma web full-stack dedicada à cultura do skate de rua, oferecendo história, ícones do esporte, guia técnico de peças, catálogo interativo de 12 manobras com tutoriais em vídeo e troca de base (**Regular / Goofy**), além de um painel de evolução gamificado para acompanhamento de progresso e metas pessoais.

---

## Funcionalidades

* **Catálogo Interativo de Manobras:** 12 manobras divididas por nível de dificuldade (**Iniciante**, **Intermediário** e **Avançado**), com seletor dinâmico de base (`Regular` / `Goofy`), descrição técnica e vídeos tutoriais em português.
* **Autenticação e Sessão:** Cadastro e login de skatistas com controle de sessão no navegador (`sessionStorage`).
* **Painel de Evolução (Dashboard):**
  * Contadores em tempo real de manobras cadastradas, manobras acertadas e pontos acumulados.
  * Sistema de **Rankings** (`LVL 1 Iniciante`, `LVL 2 Intermediário`, `LVL 3 Avançado` e `LVL 4 Lenda`) com barra de progresso dinâmica.
  * Progresso por nível de dificuldade e percentual geral de conclusão do catálogo.
  * **Mapa das 12 Manobras** com status visual (*Acertada*, *Treinando* e *Pendente*).
  * Gráfico de **Rosca de Perfil** (`Chart.js`) com filtro entre manobras acertadas e treinando/cadastradas.
  * Gerenciamento de **Metas Pessoais** (criação e conclusão de objetivos).

---

## Catálogo de Manobras e Pontuação

| Manobra | Dificuldade | Pontos |
| :--- | :--- | :---: |
| Remada e Equilíbrio | Iniciante | 1 pt |
| Ollie | Iniciante | 1 pt |
| Manual | Iniciante | 1 pt |
| Drop-in | Iniciante | 1 pt |
| Shove-it | Intermediário | 2 pts |
| Kickflip | Intermediário | 2 pts |
| Heelflip | Intermediário | 2 pts |
| 50-50 | Intermediário | 2 pts |
| Boardslide | Intermediário | 2 pts |
| Tre Flip | Avançado | 3 pts |
| Hardflip | Avançado | 3 pts |
| Impossible | Avançado | 3 pts |

---

## Tecnologias Utilizadas

* **Front-end:** HTML5, CSS3, JavaScript e [Chart.js](https://www.chartjs.org/)
* **Back-end:** Node.js e Express (`web-data-viz`)
* **Banco de Dados:** MySQL

---

## Banco de Dados

O sistema utiliza um banco relacional MySQL composto por 4 tabelas principais:

* `usuario`: armazena os dados cadastrais e credenciais dos skatistas.
* `manobra`: catálogo das 12 manobras com sua respectiva dificuldade e pontuação.
* `manobra_usuario`: registra as manobras adicionadas por cada usuário, status de acerto (`sim` / `nao`) e datas de cadastro e acerto.
* `meta_usuario`: armazena as metas pessoais criadas pelo usuário e seu status de conclusão (`sim` / `nao`).

---

## Estrutura de Pastas

```text
SbTrickBase/
├── public/
│   ├── assets/             # Imagens e recursos visuais
│   ├── css/
│   │   └── style.css       # Estilização global da plataforma
│   ├── dashboard/
│   │   └── painel.html     # Painel de evolução do skatista
│   ├── js/
│   │   ├── login.js        # Autenticação de usuário
│   │   ├── painel.js       # Lógica do dashboard, gráficos e rankings
│   │   └── sessao.js       # Validação de sessão e controle de cabeçalho
│   ├── Index-TrkBs.html    # Página inicial
│   ├── historia.html       # História do skate
│   ├── icones.html         # Ícones e referências do skate
│   ├── manobras.html       # Catálogo geral de manobras
│   ├── pecas.html          # Guia de peças e setup
│   ├── login.html          # Tela de login
│   └── cadastro.html       # Tela de cadastro
├── src/                    # Rotas, controllers, models e configuração do banco
├── .env                    # Variáveis de ambiente locais (ignorado no Git)
├── .env.dev                # Variáveis de ambiente de desenvolvimento (ignorado no Git)
├── .gitignore              # Arquivos e pastas ignorados no controle de versão
├── app.js                  # Ponto de entrada do servidor Node.js
└── package.json            # Dependências e scripts do projeto

Desenvolvido por Luiz Roberto (@LuizRoberto17).