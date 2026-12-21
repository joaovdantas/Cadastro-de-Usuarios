# Cadastro de Usuários

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

> **Projeto full stack de cadastro de usuários:** React no front-end, Express no back-end e Supabase como banco de dados.

Projeto pessoal de estudos que integra **front-end** e **back-end** em uma aplicação completa de cadastro de usuários, com as quatro operações de um CRUD: criar, listar, atualizar e excluir.

O objetivo principal foi praticar, na prática, como as duas pontas de uma aplicação conversam entre si, e aprender a usar o **React** na construção da interface.

## Sobre o projeto

A aplicação permite cadastrar usuários com nome, idade e e-mail, listar os usuários já cadastrados e excluí-los. O front-end consome a API do back-end, que por sua vez grava e lê os dados em um banco de dados na nuvem.

Este projeto foi desenvolvido com foco em aprendizado. Para chegar até aqui, usei muito a **documentação oficial** das ferramentas, que foi a principal fonte de estudo durante todo o desenvolvimento.

## Por que Supabase e não MongoDB

No projeto original, a integração seria com um banco de dados **MongoDB**. Optei por usar o **Supabase** porque era um banco que eu tinha interesse e curiosidade de aprender. Para fazer essa integração, estudei a documentação oficial do Supabase.

## Melhorias além do projeto original

O projeto original não previa o uso de `try/catch`. Eu o implementei por conta própria, para aprender e melhorar o meu código, estudando a documentação oficial para aplicá-lo.

## Onde aprendi

O conhecimento base deste projeto vem do vídeo [Aprendendo React do Zero, Conectando Back e Front End, e Consumindo API](https://www.youtube.com/watch?v=_gHr2Pe5LCY&t=2464s), do canal **DevClub | Programação**.

A partir dele, fiz melhorias por conta própria: usei `try/catch` no front-end e no tratamento de erros, adicionei validações no back-end, tratei o caso de e-mail duplicado e troquei o banco de dados original pelo Supabase. Tudo isso estudando a documentação oficial de cada ferramenta.

## Tecnologias utilizadas

### Front-end

- **React**, para construir a interface com componentes e hooks (`useState`, `useEffect` e `useRef`)
- **Vite**, como ambiente de desenvolvimento
- **Axios**, para fazer as requisições HTTP à API

### Back-end

- **Node.js** com **Express**, para criar a API e as rotas
- **CORS**, para liberar a comunicação com o front-end
- **Supabase**, como banco de dados (PostgreSQL)

## Funcionalidades

- Cadastro de usuários (nome, idade e e-mail)
- Listagem dos usuários cadastrados
- Atualização de usuários na API
- Exclusão de usuários
- Validação dos dados no back-end, com retorno de erro quando algum campo é inválido
- Tratamento de e-mail duplicado, com mensagem clara para o usuário
- Tratamento de erros com `try/catch` no front-end, exibindo alertas quando algo falha

## Rotas da API

| Método | Rota | O que faz |
|---|---|---|
| POST | `/usuarios` | Cadastra um novo usuário |
| GET | `/usuarios` | Lista todos os usuários |
| PUT | `/usuarios/:id` | Atualiza um usuário |
| DELETE | `/usuarios/:id` | Exclui um usuário |

## Estrutura do repositório

```
Cadastro
├── API         # Back-end com Express e Supabase
└── front-end   # Front-end com React, Vite e Axios
```

## Como rodar o projeto

### Pré-requisitos

- Node.js instalado
- Um projeto no Supabase com a tabela `usuarios` (colunas `id`, `nome`, `email` e `idade`, com `email` único)

### Back-end

```bash
cd API
npm install
```

Crie um arquivo `.env` na pasta `API` com as credenciais do seu projeto Supabase e depois inicie o servidor:

```bash
node server.js
```

O servidor roda na porta 3000.

### Front-end

```bash
cd front-end
npm install
npm run dev
```

O front-end abre em `http://localhost:5173`.

## O que aprendi

- Como integrar um front-end em React com uma API própria usando Axios
- Como criar rotas e validações no back-end com Express
- Como conectar a API a um banco de dados PostgreSQL pelo Supabase
- Como tratar erros nas duas pontas, no back-end com códigos de status e no front-end com `try/catch`
- Como ler e aplicar a documentação oficial para resolver problemas reais

## Próximos passos

Este projeto continua em evolução: pretendo fazer novas atualizações, como as melhorias listadas abaixo.

- Adicionar a edição de usuários na interface
- Trocar os alertas por mensagens exibidas na própria tela
- Restringir o CORS para aceitar apenas o front-end em produção
