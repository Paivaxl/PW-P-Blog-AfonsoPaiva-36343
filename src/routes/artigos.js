const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/artigoController');
const { proteger } = require('../middleware/auth');
const validar = require('../middleware/validar');
const comentarioRouter = require('./comentarios');

router.use('/:artigoId/comentarios', comentarioRouter);

router.get('/', ctrl.listar);
router.get('/:id', ctrl.obterPorId);
router.post('/', proteger, validar, ctrl.criar);
router.put('/:id', proteger, ctrl.atualizar);
router.delete('/:id', proteger, ctrl.apagar);

const rotasComentarios = require('./comentarios');


router.use('/:artigoId/comentarios', rotasComentarios);

module.exports = router;
