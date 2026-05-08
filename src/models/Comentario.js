const mongoose = require('mongoose');

const comentarioSchema = new mongoose.Schema({
  _id: { type: Number, required: true },
  conteudo: { type: String, required: true },
  artigoId: { type: Number, required: true },
  autor: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilizador' },
  data: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Comentario', comentarioSchema);

