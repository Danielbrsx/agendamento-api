const mongoose = require('mongoose');

const AgendamentoSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true },
    descricao: { type: String },
    nomeCliente: { type: String, required: true },
    emailCliente: { type: String, required: true },
    dataHora: { type: Date, required: true },
    duracaoMinutos: { type: Number, default: 60 },
    status: {
      type: String,
      enum: ['agendado', 'concluido', 'cancelado', 'ausente'],
      default: 'agendado'
    },
    local: { type: String },
    preco: { type: Number, default: 0 },
    observacoes: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Agendamento', AgendamentoSchema);
