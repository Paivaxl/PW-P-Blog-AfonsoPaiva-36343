const validarArtigo = (req, res, next) => {
  const { titulo, conteudo } = req.body;

  if (!titulo || !conteudo) {
    return res.status(400).json({ erro: 'Titulo e conteudo sao obrigatorios' });
  }

  next();
};

module.exports = validarArtigo;