const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const artigoRouter = require('./routes/artigos');
const authRouter = require('./routes/auth'); 

dotenv.config();

const app = express();

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/blogue')
  .then(() => console.log('Conectado ao MongoDB'))
  .catch(err => console.error('Erro ao conectar:', err));

app.use('/api/artigos', artigoRouter);
app.use('/api/auth', authRouter);

const PORT = 9000;
app.listen(PORT, () => {
  console.log(`Servidor a correr na porta ${PORT}`);
});
const rotasArtigos = require('./routes/artigos'); 
app.use('/api/artigos', rotasArtigos);





module.exports = app;