# TaskAnban – Mini Kanban de Tarefas

Aplicação fullstack de um quadro Kanban com três colunas fixas (**A Fazer**, **Em Progresso**, **Concluídas**), desenvolvida com **React** no frontend e **Go** no backend.

## Funcionalidades

- **CRUD completo** de tarefas (criar, listar, editar, excluir)
- **Três colunas fixas** com contagem de tarefas
- **Drag and drop** nativo (HTML5) para mover tarefas entre colunas
- **Botões de movimentação** rápidos no rodapé dos cartões
- **Painel Lateral do Lado Direito** que abre ao clicar em uma tarefa para exibir detalhes
- **Painel Lateral Sanfonado** para criação e edição de tarefas (desliza da direita e reduz o espaço central do Kanban)
- **Painel de Filtros e Busca** (busca por texto e filtros por Prazo e Prioridade)
- **Persistência em arquivo JSON** (dados mantidos entre reinicializações)
- **Feedbacks visuais** (loading, toasts de sucesso/erro)
- **Design responsivo** com tema dark premium

## Estrutura do Projeto

```
taskanban/
├── backend/
│   ├── main.go            # Servidor HTTP, CORS, rotas
│   ├── handlers.go        # Endpoints REST (GET, POST, PUT, DELETE)
│   ├── models.go          # Struct Task, validações
│   ├── store.go           # Armazenamento em memória + persistência JSON
│   ├── handlers_test.go   # Testes dos endpoints
│   ├── go.mod / go.sum
│   └── tasks.json         # Arquivo de persistência (gerado em runtime)
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx / App.css
│       ├── api/tasks.js
│       ├── hooks/useTasks.js
│       └── components/
│           ├── Board.jsx
│           ├── Column.jsx
│           ├── TaskCard.jsx
│           ├── TaskFormPanel.jsx   # Formulário sanfonado lateral
│           ├── TaskDetailPanel.jsx # Detalhes da tarefa lateral
│           ├── FilterSidebar.jsx   # Barra lateral de filtros
│           ├── Header.jsx          # Header simplificado
│           └── Toast.jsx
├── docs/
│   └── user-flow.png
├── docker-compose.yml
├── Dockerfile.backend
├── Dockerfile.frontend
└── README.md
```

## Como Rodar

### Pré-requisitos

- **Go** 1.21+
- **Node.js** 18+
- **npm** 9+

### Backend

```bash
cd backend
go mod tidy
go run .
```

O servidor inicia na porta **8080**.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

O frontend inicia na porta **5173**. Acesse [http://localhost:5173](http://localhost:5173).

### Docker (alternativo)

```bash
docker-compose up --build
```

Sobe ambos os serviços (backend na 8080, frontend na 5173).

### Testes

```bash
cd backend
go test -v ./...
```

## Decisões Técnicas

| Decisão | Justificativa |
|---|---|
| **Vite** para frontend | Build rápido, setup mínimo, padrão moderno para React |
| **HTML5 Drag and Drop** | API nativa do browser, zero dependências extras |
| **net/http (stdlib)** no backend | Sem framework externo, Go idiomático para API simples |
| **sync.RWMutex** no store | Thread-safe sem banco de dados ou dependências externas |
| **UUID v4** para IDs | Identificadores universalmente únicos, sem auto-increment |
| **Persistência em JSON** | Simples, legível, sem necessidade de banco de dados |
| **CSS puro (vanilla)** | Controle total sobre o design sem dependência de frameworks CSS |

## API REST

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/tasks` | Lista todas as tarefas |
| `POST` | `/tasks` | Cria uma nova tarefa |
| `PUT` | `/tasks/{id}` | Atualiza uma tarefa |
| `DELETE` | `/tasks/{id}` | Exclui uma tarefa |

### Modelo de Tarefa

```json
{
  "id": "uuid",
  "title": "Título da tarefa",
  "description": "Descrição opcional",
  "status": "todo | in_progress | done",
  "tag": "Design de UI | Pesquisa UX | Marketing | Redação | Design Web | Design 3D | Desenvolvimento",
  "priority": "Alta | Média | Baixa",
  "due_date": "Hoje | Amanhã | Em 2 dias",
  "created_at": "2026-08-11T00:00:00Z",
  "updated_at": "2026-08-11T00:00:00Z"
}
```

### Validações

- **Título** é obrigatório (não pode ser vazio)
- **Status** deve ser um dos valores: `todo`, `in_progress`, `done`

## Limitações Conhecidas

- Não há autenticação/autorização
- Não há ordenação das tarefas dentro das colunas
- A persistência em JSON não é adequada para cenários de alta concorrência
- Não há suporte a múltiplos usuários simultâneos

## Melhorias Futuras

- Adicionar autenticação de usuários
- Implementar banco de dados (SQLite/PostgreSQL)
- Adicionar ordenação por drag-and-drop dentro da mesma coluna
- Implementar WebSocket para atualização em tempo real
