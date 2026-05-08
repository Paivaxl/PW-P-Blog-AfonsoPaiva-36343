const Artigo = require('../models/Artigo');

exports.criar = async (req, res) => {
  try {
    const ultimoArtigo = await Artigo.findOne().sort({ _id: -1 });
    const novoId = ultimoArtigo ? ultimoArtigo._id + 1 : 1;

    const artigo = new Artigo({
      _id: novoId,
      titulo: req.body.titulo,
      conteudo: req.body.conteudo,
      categoria: req.body.categoria,
      publicado: req.body.publicado,
      autor: req.utilizador._id
    });

    await artigo.save();
    res.status(201).json(artigo);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
};

exports.listar = async (req, res) => {
  try {
    const artigos = await Artigo.find().populate('autor', 'nome');
    res.json(artigos);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

exports.obterPorId = async (req, res) => {
  try {
    const artigo = await Artigo.findById(req.params.id).populate('autor', 'nome');
    if (!artigo) return res.status(404).json({ erro: 'Artigo nao encontrado' });
    res.json(artigo);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

exports.atualizar = async (req, res) => {
  try {
    const artigo = await Artigo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(artigo);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

exports.apagar = async (req, res) => {
  try {
    await Artigo.findByIdAndDelete(req.params.id);
    res.json({ mensagem: 'Artigo apagado' });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};