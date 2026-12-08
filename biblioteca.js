const express = require('express');
const app = express();

app.use(express.json());



let livros = [
  { id: 1, titulo: 'O Senhor dos Anéis', autor: 'J.R.R. Tolkien' },
  { id: 2, titulo: '1984', autor: 'George Orwell' },
  { id: 3, titulo: 'O Pequeno Príncipe', autor: 'Antoine de Saint-Exupéry' }
];

app.get('/livros', (req, res) => {
  res.json(livros);
} );

app.post('/livros', (req, res) => {
  const novoLivro = req.body;
  livros.push(novoLivro);
  res.json(livros);
} );

app.delete('/livros/:id', (req, res) => {
const id = req.params.id;
livros = livros.filter(livro => livro.id != id);
res.json(livros);
})


app.put('/livros/:id', (req, res) => {
  const id = req.params.id;
  const livro = livros.find(livro => livro.id == id);
  if (livro) {
    livro.titulo = req.body.titulo;
    livro.autor = req.body.autor;
    res.json(livro);
  } else {
    res.status(404).json({ message: 'Livro não encontrado' });
  }

})

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
}); 