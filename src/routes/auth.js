const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/authController');

router.post('/registo', ctrl.registo);
router.post('/login', ctrl.login);

module.exports = router;