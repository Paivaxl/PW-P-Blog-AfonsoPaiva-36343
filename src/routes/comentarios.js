const express = require('express');
const router = express.Router({ mergeParams: true });
const ctrl = require('../controllers/comentarioController');
const { proteger } = require('../middleware/auth');

router.get('/', ctrl.listar);
router.post('/', proteger, ctrl.criar); 
router.put('/:id', proteger, ctrl.atualizar); 
router.delete('/:id', proteger, ctrl.apagar); 

module.exports = router;

module.exports = router;
