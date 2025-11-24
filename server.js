require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./src/config/db');
const agendamentoRoutes = require('./src/routes/agendamentos');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

if (!process.env.MONGODB_URI) {
  console.error('Erro: MONGODB_URI não foi definida no .env!');
  process.exit(1);
}

connectDB(process.env.MONGODB_URI);

app.use('/api/agendamentos', agendamentoRoutes);

app.get('/', (req, res) => {
  res.json({ mensagem: 'API de Agendamentos funcionando!' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
