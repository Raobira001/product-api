const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Read JSON sent in the request body
app.use(express.json());

// In-memory storage (resets when the server restarts)
let products = [];
let nextId = 1;

const findProduct = (id) => products.find((p) => p.id === Number(id));

// Create a product
app.post('/products', (req, res) => {
  const { name, price } = req.body || {};

  if (typeof name !== 'string' || !name.trim() || typeof price !== 'number' || price < 0) {
    return res.status(400).json({ message: 'A name and a price (number, 0 or more) are required' });
  }

  const product = { id: nextId++, name: name.trim(), price };
  products.push(product);
  res.status(201).json(product);
});

// Get all products
app.get('/products', (req, res) => {
  res.json(products);
});

// Get a product by ID
app.get('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

// Update a product (send name, price or both)
app.put('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const { name, price } = req.body || {};

  if (name === undefined && price === undefined) {
    return res.status(400).json({ message: 'Send a name or a price to update' });
  }
  if (name !== undefined && (typeof name !== 'string' || !name.trim())) {
    return res.status(400).json({ message: 'Name must be non-empty text' });
  }
  if (price !== undefined && (typeof price !== 'number' || price < 0)) {
    return res.status(400).json({ message: 'Price must be a number, 0 or more' });
  }

  if (name !== undefined) product.name = name.trim();
  if (price !== undefined) product.price = price;
  res.json(product);
});
if (name !== undefined && (typeof name !== 'string' || !name.trim())) {
// Delete a product
app.delete('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  products = products.filter((p) => p.id !== product.id);
  res.json({ message: 'Product deleted', product });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
