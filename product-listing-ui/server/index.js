const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

const products = [
  
  {
    id: 1,
    name: 'Canvas Office Bag',
    category: 'Accessories',
    price: 1299,
    rating: 4.2,
    description: 'Strong canvas bag with laptop pocket.'
  },
  {
    id: 2,
    name: 'Leather Wallet Pro',
    category: 'Accessories',
    price: 999,
    rating: 4.3,
    description: 'Premium leather wallet with multiple slots.'
  },
  {
    id: 3,
    name: 'Stylish Sunglasses',
    category: 'Accessories',
    price: 799,
    rating: 4.1,
    description: 'UV protected sunglasses for daily wear.'
  },

  
  {
    id: 4,
    name: 'Wireless Mouse M20',
    category: 'Electronics',
    price: 899,
    rating: 4.1,
    description: 'Compact mouse with silent click buttons.'
  },
  {
    id: 5,
    name: 'GoBoult Mustang edition Smart watch',
    category: 'Electronics',
    price: 1599,
    rating: 4.0,
    description: 'Clear sound with deep bass.'
  },
  {
    id: 6,
    name: 'ROG G17 Gaming Laptop',
    category: 'Electronics',
    price: 2999,
    rating: 4.4,
    description: 'Track fitness and notifications easily.'
  },

  
  {
    id: 7,
    name: 'Street Runner Shoes',
    category: 'Footwear',
    price: 2499,
    rating: 4.4,
    description: 'Comfort shoes with light sole.'
  },
  {
    id: 8,
    name: 'Running Shoes Pro X',
    category: 'Footwear',
    price: 2999,
    rating: 4.6,
    description: 'Perfect for running and workouts.'
  },
  {
    id: 9,
    name: 'Casual Sneakers',
    category: 'Footwear',
    price: 1999,
    rating: 4.2,
    description: 'Trendy sneakers for daily wear.'
  },

  {
    id: 10,
    name: 'Classic Denim Jacket',
    category: 'Fashion',
    price: 3299,
    rating: 4.5,
    description: 'Blue denim jacket for casual wear.'
  },
  {
    id: 11,
    name: 'Cotton T-Shirt',
    category: 'Fashion',
    price: 799,
    rating: 4.1,
    description: 'Soft breathable cotton fabric.'
  },
  {
    id: 12,
    name: 'Slim Fit Jeans',
    category: 'Fashion',
    price: 1899,
    rating: 4.3,
    description: 'Comfortable slim fit jeans.'
  }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});