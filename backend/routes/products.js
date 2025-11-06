const express = require('express');
const axios = require('axios');
const router = express.Router();

const mockProducts = [
  { id: '1', title: 'Wireless Headphones', price: 79.99 },
  { id: '2', title: 'Smart Watch', price: 199.99 },
  { id: '3', title: 'Laptop Stand', price: 39.99 },
  { id: '4', title: 'USB-C Hub', price: 49.99 },
  { id: '5', title: 'Mechanical Keyboard', price: 129.99 },
];

router.get('/', async (req, res) => {
  try {
    const response = await axios.get('https://fakestoreapi.com/products?limit=6');
    const products = response.data.map(p => ({
      id: p.id.toString(),
      name: p.title,
      price: p.price,
      image: p.image // ← Add this
    }));
    res.json(products);
  } catch (error) {
    console.log('Using mock data');
    res.json(mockProducts.map(p => ({ ...p, image: null })));
  }
});

module.exports = router;