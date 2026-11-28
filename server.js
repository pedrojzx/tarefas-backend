require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const Tarefa = mongoose.model('Tarefa', new mongoose.Schema({
  titulo: { type: String, required: true }
}));

app.get('/tarefas', async (req, res) => {
  res.json(await Tarefa.find());
});

app.post('/tarefas', async (req, res) => {
  try {
    res.status(201).json(await Tarefa.create({ titulo: req.body.titulo }));
  } catch (e) {
    res.status(400).json({ erro: e.message });
  }
});

app.put('/tarefas/:id', async (req, res) => {
  const tarefa = await Tarefa.findByIdAndUpdate(
    req.params.id,
    { titulo: req.body.titulo },
    { new: true }
  );
  if (!tarefa) return res.status(404).json({ erro: 'Tarefa não encontrada' });
  res.json(tarefa);
});

app.delete('/tarefas/:id', async (req, res) => {
  await Tarefa.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => app.listen(process.env.PORT || 3000, () => console.log('API rodando')))
  .catch((e) => console.error(e));
