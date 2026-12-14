const express = require('express');
const app = express();

app.use(express.json());

let pizzas = [
  { id: 1, name: 'Margherita', price: 8.99 },
  { id: 2, name: 'Pepperoni', price: 9.99 },
  { id: 3, name: 'Hawaiian', price: 10.99 }
];

app.get('/pizzas', (req, res) => {
  res.json(pizzas);
});

app.get('/pizzas/:id', (req, res) => {
  const pizza = pizzas.find(item => item.id === Number(req.params.id));
  if (!pizza) return res.status(404).json({ error: 'Pizza não encontrada' });
  res.json(pizza);
});

app.put('/pizzas/:id', (req, res) => {
  const pizza = pizzas.find(item => item.id === Number(req.params.id));
  if (!pizza) return res.status(404).json({ error: 'Pizza não encontrada' });

  const { name, price } = req.body;
  if (typeof name !== 'string' || typeof price !== 'number') {
    return res.status(400).json({ error: 'Informe name e price válidos' });
  }

  pizza.name = name;
  pizza.price = price;
  res.json(pizza);
});

app.delete('/pizzas/:id', (req, res) => {
  const index = pizzas.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Pizza não encontrada' });

  const [deletedPizza] = pizzas.splice(index, 1);
  res.json(deletedPizza);
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});

