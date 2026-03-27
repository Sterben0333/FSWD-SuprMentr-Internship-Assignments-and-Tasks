import { useEffect, useState } from 'react';
import ProductList from './components/ProductList';

function App() {
  const [cartCount, setCartCount] = useState(0);

  const products = [
    { id: 1, name: 'Classmate Notebook', price: 70 },
    { id: 2, name: 'Milton 2L Thermus Bottle', price: 1000 },
    { id: 3, name: 'Razer Headphone', price: 5000 },
    { id: 4, name: 'IQoo NEO 9 Pro', price: 49000 }
  ];

  function addToCart() {
    setCartCount(function (oldCount) {
      return oldCount + 1;
    });
  }

  useEffect(function () {
    console.log('Cart count updated:', cartCount);
  }, [cartCount]);

  return (
    <div className="page">
      <h1> DYNAMIC PRODUCT CART </h1>
      <p className="count-box"> Cart Count: {cartCount}</p>
      <ProductList products={products} onAdd={addToCart} />
    </div>
  );
}

export default App;
