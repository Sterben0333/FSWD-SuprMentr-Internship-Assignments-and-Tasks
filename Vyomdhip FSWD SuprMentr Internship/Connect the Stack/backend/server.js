const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 2000;

app.use(cors());
app.use(express.json());

let notes = [
  { id: 1, title: 'First Note', content: 'This is a sample note' },
  { id: 2, title: 'Idea', content: 'Build something useful' }
];

app.get('/api/notes', function (req, res) {
  res.json(notes);
});

app.post('/api/notes', function (req, res) {
  const body = req.body;

  if (!body.title || !body.content) {
    return res.status(400).json({ message: 'title and content required' });
  }

  const newNote = {
    id: notes.length + 1,
    title: body.title,
    content: body.content
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

app.delete('/api/notes/:id', function (req, res) {
  const id = Number(req.params.id);

  notes = notes.filter(n => n.id !== id);

  res.json({ message: 'Note deleted' });
});

app.listen(PORT, function () {
  console.log('Backend running on http://localhost:' + PORT);
});