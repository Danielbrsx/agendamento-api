const Agendamento = require('../models/Agendamento');

// Criar agendamento
exports.criarAgendamento = async (req, res) => {
  try {
    const novo = new Agendamento(req.body);
    const salvo = await novo.save();
 
    res.status(201).json(salvo);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
};

// Listar agendamentos
exports.listarAgendamentos = async (req, res) => {
  try {
    const dados = await Agendamento.find();
    res.json(dados);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// Buscar por ID
exports.buscarPorId = async (req, res) => {
  try {
    const item = await Agendamento.findById(req.params.id);
    if (!item) return res.status(404).json({ mensagem: 'Agendamento não encontrado.' });

    res.json(item);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
};

// Atualizar
exports.atualizarAgendamento = async (req, res) => {
  try {
    const atualizado = await Agendamento.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!atualizado) return res.status(404).json({ mensagem: 'Agendamento não encontrado.' });

    res.json(atualizado);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
};

// Apagar
exports.removerAgendamento = async (req, res) => {
  try {
    const apagado = await Agendamento.findByIdAndDelete(req.params.id);

    if (!apagado) return res.status(404).json({ mensagem: 'Agendamento não encontrado.' });

    res.json({ mensagem: 'Agendamento removido com sucesso!' });
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
};
