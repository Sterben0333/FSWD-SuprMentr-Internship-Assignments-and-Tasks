const express = require('express');
const booksRoutes = require('./routes/bookRoutes');
const authorsRoutes = require('./routes/authorRoutes');

const app = express();
const PORT = 2000;

app.use(express.json());

app.get('/', function (req, res) {
  res.send('Route Master API is running. Use /books and /authors');
});

app.use('/books', booksRoutes);
app.use('/authors', authorsRoutes);

app.use(function (req, res) {
  res.status(404).json({ message: 'Route not found' });
});

if (require.main === module) {
  app.listen(PORT, function () {
    console.log('Route Master server running on http://localhost:' + PORT);
  });
}

module.exports = app;
