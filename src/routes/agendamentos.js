const express = require('express');
const router = express.Router();
const controller = require('../controllers/agendamentoController');

router.post('/', controller.criarAgendamento);
router.get('/', controller.listarAgendamentos);
router.get('/:id', controller.buscarPorId);
router.put('/:id', controller.atualizarAgendamento);
router.delete('/:id', controller.removerAgendamento);

module.exports = router;
