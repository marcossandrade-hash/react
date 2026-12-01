# Monolito · Front-end React

Projeto didático da Nova Roma para praticar a integração de um frontend React com a API do **monolito** (Express + Sequelize + SQLite). Na interface, você pode cadastrar, pesquisar pelo nome, editar e excluir **contatos**, **usuários** e **produtos**.

## Como executar

Você precisa de **Node.js** com npm. Abra dois terminais e mantenha os dois processos rodando.

**Terminal 1: monolito (back-end, porta 3000)**

```sh
cd monolito-2026-1
npm install
npm start
```

**Terminal 2: React (front-end, porta 5173)**

```sh
cd template-repo-react
npm ci
```

Na raiz do React, copie `.env.example` para `.env`. No PowerShell, use `Copy-Item .env.example .env`. No macOS ou Linux, use `cp .env.example .env`. O arquivo define a URL da API usada pelo frontend.

```env
VITE_API_URL=http://localhost:3000/api
```

Depois inicie o Vite com `npm run dev` e abra `http://localhost:5173`. Se alterar o `.env`, reinicie o Vite.

> O monolito precisa estar com o **CORS** liberado (`server.js`). Sem isso o navegador bloqueia as chamadas do React, que roda em outra porta.

## Onde está cada parte

| Arquivo ou pasta | Responsabilidade |
| --- | --- |
| [src/App.jsx](src/App.jsx) | Mostra o menu e escolhe qual cadastro exibir. |
| [src/pages/](src/pages/) | Uma página por cadastro (`Contatos`, `Usuarios`, `Produtos`). Cada uma carrega a lista, mantém o estado da tela e atualiza a lista após a resposta do servidor. |
| [src/components/](src/components/) | O formulário (criar e editar) e o cartão de cada cadastro. |
| [src/services/api.js](src/services/api.js) | Monta a URL e faz as requisições com `fetch`. |

## Como o React conversa com a API

Ao abrir uma página, ela chama a função de listar (por exemplo `listarContatos`). O serviço envia um `GET /api/contatos`, o monolito lê o SQLite e responde com JSON. O React usa `setContatos` para renderizar os dados recebidos. Na criação, edição e exclusão, a tela espera a confirmação do servidor antes de atualizar a lista.

| Ação | Rota | Corpo da requisição | Resposta de sucesso |
| --- | --- | --- | --- |
| Listar | `GET /api/contatos` | — | `200` com uma lista |
| Criar | `POST /api/contatos` | `{"nome":"Maria","email":"maria@email.com","telefone":"(81) 99999-0000"}` | `201` com o contato criado e seu `id` |
| Editar | `PUT /api/contatos/:id` | os mesmos campos | `200` com o contato atualizado |
| Excluir | `DELETE /api/contatos/:id` | — | `204` sem corpo |

As rotas de `/api/usuarios` (nome, email, senha) e `/api/produtos` (referencia, descricao, preco, estoque) funcionam do mesmo jeito. Para acompanhar as requisições, abra as ferramentas de desenvolvedor do navegador e vá à aba **Rede** (*Network*).

## Atenção: senhas

A API de usuários do monolito devolve e grava a `senha` em texto puro. Em um projeto real, aplique hash (por exemplo `bcrypt`) no monolito.
