# Support Tickets API

API REST simples para gerenciamento de tickets de suporte técnico, construída em Node.js puro (sem frameworks), usando o módulo `http` nativo e um banco de dados em arquivo JSON.

## Tecnologias

- Node.js (ESM)
- `node:http` — servidor HTTP
- `node:fs/promises` — persistência em arquivo
- `node:crypto` — geração de IDs (`randomUUID`)

## Como rodar

```bash
npm run dev
```

O servidor sobe em `http://localhost:3333` com `--watch` (reinicia automaticamente a cada alteração).

## Estrutura do projeto

```
src/
├── server.js                    # cria o servidor HTTP e a pipeline de middlewares
├── middleware/
│   ├── jsonHandler.js           # faz parse do body da requisição como JSON
│   └── routeHandler.js          # casa a URL com uma rota e chama o controller
├── routes/
│   ├── index.js                 # compila as rotas com suas regex de path
│   └── tickets.js                # definição das rotas de /tickets
├── controllers/tickets/
│   ├── create.js                 # POST /tickets
│   └── index.js                  # GET /tickets
├── database/
│   ├── database.js              # classe Database (insert/select em JSON)
│   └── db.json                   # arquivo onde os dados são persistidos
└── utils/
    ├── parseRoutePath.js         # converte "/tickets/:id" em RegExp com grupos nomeados
    └── extractQueryParams.js     # transforma "status=closed&x=1" em objeto
```

## Endpoints

### Criar ticket

```
POST /tickets
Content-Type: application/json
```

**Body:**
```json
{
  "equipament": "Computador",
  "description": "Computador não liga",
  "user_name": "Angelo Cabral"
}
```

**Resposta:** `201 Created`
```json
{
  "id": "0c927589-b6cc-448e-9702-9ed876acd0e8",
  "equipament": "Computador",
  "description": "Computador não liga",
  "user_name": "Angelo Cabral",
  "status": "open",
  "created_at": "2026-08-13T09:55:51.170Z",
  "updated_at": "2026-08-13T09:55:51.171Z"
}
```

### Listar tickets

```
GET /tickets
GET /tickets?status=open
```

Sem query params, retorna todos os tickets. Com `?status=`, filtra pelo campo `status` (comparação case-insensitive).

**Resposta:** `200 OK`
```json
[
  {
    "id": "0c927589-b6cc-448e-9702-9ed876acd0e8",
    "equipament": "Computador",
    "description": "Computador não liga",
    "user_name": "Angelo Cabral",
    "status": "open",
    "created_at": "2026-08-13T09:55:51.170Z",
    "updated_at": "2026-08-13T09:55:51.171Z"
  }
]
```

## Banco de dados

Os dados são armazenados em [`src/database/db.json`](src/database/db.json), agrupados por tabela (ex.: `tickets`). A classe `Database` carrega o arquivo em memória na inicialização e persiste a cada `insert`.
