const Comentario = require('../models/Comentario');

exports.criar = async (req, res) => {
  try {
    const { conteudo } = req.body;
    const { artigoId } = req.params;

    const ultimoCom = await Comentario.findOne().sort({ _id: -1 }).exec();
    
    let novoId = 1;
    if (ultimoCom && ultimoCom._id) {
      novoId = parseInt(ultimoCom._id) + 1;
    }

    const comentario = new Comentario({
      _id: novoId,
      conteudo,
      artigoId: Number(artigoId),
      autor: req.utilizador._id
    });

    await comentario.save();
    res.status(201).json(comentario);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ erro: "ID duplicado, tente novamente" });
    }
    res.status(400).json({ erro: error.message });
  }
};

exports.listar = async (req, res) => {
  try {
    const lista = await Comentario.find({ artigoId: req.params.artigoId })
      .populate('autor', 'nome');
    res.json(lista);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

exports.atualizar = async (req, res) => {
  try {
    const comentario = await Comentario.findOneAndUpdate(
      { _id: req.params.id, artigoId: req.params.artigoId },
      { conteudo: req.body.conteudo },
      { new: true }
    );
    if (!comentario) return res.status(404).json({ erro: 'Nao encontrado' });
    res.json(comentario);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

exports.apagar = async (req, res) => {
  try {
    
    const comentario = await Comentario.findByIdAndDelete(req.params.id);

    if (!comentario) {
      return res.status(404).json({ erro: 'Comentario nao encontrado' });
    }

    res.json({ mensagem: 'Eliminado com sucesso' });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

