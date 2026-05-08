const mongoose = require('mongoose');

const artigoSchema = new mongoose.Schema({
  _id: { type: Number, required: true },
  titulo: { type: String, required: true },
  conteudo: { type: String, required: true },
  categoria: { type: String },
  publicado: { type: Boolean, default: false },
  autor: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilizador' }
});

module.exports = mongoose.model('Artigo', artigoSchema);