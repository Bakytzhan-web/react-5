
import { useState } from "react";
import "./App.css";

import ProductList from "./components/ProductList";

import Cart from "./components/Cart";

function App() {
  const productsData = [
    { id: 1, name: "Книга", price: 500, category: "Книги" },
    { id: 2, name: "Футболка", price: 1500, category: "Одежда" },
    { id: 3, name: "Наушники", price: 3000, category: "Электроника" },
    { id: 4, name: "Штаны", price: 2000, category: "Одежда" },
    { id: 5, name: "Телефон", price: 25000, category: "Электроника" },
  ];
  const [cart, setCart] = useState([]);


  function addToCart(product) {
    setCart(prev => [...prev, product]);
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(item => item.id !== id));
  }

  return (
    <div>
      <ProductList
        addToCart={addToCart}
      />

  

      <Cart
        cart={cart}
        removeFromCart={removeFromCart}
      />
    </div>
  );
}

export default App;



