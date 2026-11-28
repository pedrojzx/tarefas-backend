# Tarefas - Backend

API REST em Node.js + Express + Mongoose para o app de tarefas.

## Como rodar

1. Instale as dependências:
   ```
   npm install
   ```
2. Copie `.env.example` para `.env` e coloque sua string de conexão do MongoDB (Atlas ou local) em `MONGO_URI`.
3. Inicie:
   ```
   npm start
   ```

A API sobe em `http://localhost:3000`.

## Rotas

| Método | Rota         | Descrição     |
|--------|--------------|---------------|
| GET    | /tarefas     | Lista tarefas |
| POST   | /tarefas     | Cria tarefa   |
| PUT    | /tarefas/:id | Edita tarefa  |
| DELETE | /tarefas/:id | Exclui tarefa |

Body (POST/PUT): `{ "titulo": "Estudar React Native" }`
