# Frontend — Rick and Morty Search (React)

Este projeto é o **frontend em React** que consome a API desenvolvida em Laravel.

Ele permite buscar personagens do universo **Rick and Morty**, visualizar detalhes em cards e navegar entre páginas usando paginação.

BACKEND => https://github.com/eriksgda/API-tecnoponto-challenge

## Tecnologias Utilizadas

- React + TypeScript
- Axios
- CSS Modules / CSS padrão
- Vite

## Pré-requisitos

Antes de rodar o frontend, você precisa estar com a API rodando localmente:

- Backend Laravel ativo em:

```text
http://127.0.0.1:8000
```

## Instalação

Clone o repositório:

```bash
git clone https://github.com/eriksgda/WEB-tecnoponto-challenge.git
```

Instale as dependências:

```bash
npm install
```

Rode o projeto:

```bash
npm run dev
```

## Rotas

### Página inicial

localhost:5173/

- Input de busca
- Paginação
- Lista de personagens

### Página de logs

localhost:5173/logs

- Exibe todos logs de buscas da API

OBS: /logs deve ser acessada manualmente via URL