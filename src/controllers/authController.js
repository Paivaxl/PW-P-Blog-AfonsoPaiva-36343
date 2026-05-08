const Utilizador = require('../models/Utilizador');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.registo = async (req, res) => {
  try {
    const { nome, email, password } = req.body;
    const utilizadorExiste = await Utilizador.findOne({ email });
    
    if (utilizadorExiste) {
      return res.status(400).json({ erro: 'Este email ja esta registado' });
    }

    const utilizador = await Utilizador.create({ nome, email, password });
    const token = jwt.sign({ id: utilizador._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.status(201).json({ token, nome: utilizador.nome });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const utilizador = await Utilizador.findOne({ email }).select('+password');

    if (!utilizador || !(await bcrypt.compare(password, utilizador.password))) {
      return res.status(401).json({ erro: 'Credenciais invalidas' });
    }

    const token = jwt.sign({ id: utilizador._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, nome: utilizador.nome });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};