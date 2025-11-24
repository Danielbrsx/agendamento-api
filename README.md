Sistema de Agendamentos – API RESTful com Node.js + MongoDB

API desenvolvida para a disciplina Desenvolvimento de API’s.
Permite cadastrar, listar, atualizar e excluir agendamentos, utilizando MongoDB Atlas como banco de dados.

Como executar
1. Instalar dependências:
npm install

2. Criar o arquivo .env na pasta raiz:
MONGODB_URI=sua-string-do-mongo
PORT=4000

3. Rodar o servidor:
node server.js


A API ficará disponível em:

http://localhost:4000/api/agendamentos

📌 Rotas da API (CRUD)
🟢 Criar (POST)
POST /api/agendamentos


Body:

{
  "titulo": "Consulta médica",
  "nomeCliente": "Daniel",
  "emailCliente": "daniel@example.com",
  "dataHora": "2025-02-10T10:30:00"
}

🔵 Listar todos (GET)
GET /api/agendamentos

🔵 Buscar por ID (GET)
GET /api/agendamentos/:id

🟡 Atualizar (PUT)
PUT /api/agendamentos/:id

🔴 Excluir (DELETE)
DELETE /api/agendamentos/:id

🗂 Estrutura
src/config/db.js
src/controllers/agendamentoController.js
src/models/Agendamento.js
src/routes/agendamentos.js

Autor:

Daniel Reis – Curso: Sistemas de Informação