import React, { useState } from 'react';
import './App.css';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import AboutPage from './pages/AboutPage';
import InventoryPage from './pages/InventoryPage';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existingIndex = cart.findIndex(
      item => item.id === product.id && item.selectedSize === product.selectedSize
    );

    if (existingIndex >= 0) {
      const newCart = [...cart];
      newCart[existingIndex].quantity += 1;
      setCart(newCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (index, change) => {
    const newCart = [...cart];
    newCart[index].quantity += change;
    if (newCart[index].quantity <= 0) {
      newCart.splice(index, 1);
    }
    setCart(newCart);
  };

  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="App">
      <Navigation 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        cartCount={cartCount}
      />
      
      {currentPage === 'home' && (
        <HomePage 
          setCurrentPage={setCurrentPage}
          setSelectedProduct={setSelectedProduct}
        />
      )}
      
      {currentPage === 'shop' && (
        <ShopPage 
          setCurrentPage={setCurrentPage}
          setSelectedProduct={setSelectedProduct}
          addToCart={addToCart}
        />
      )}
      
      {currentPage === 'product' && selectedProduct && (
        <ProductDetail 
          product={selectedProduct}
          addToCart={addToCart}
          setCurrentPage={setCurrentPage}
        />
      )}
      
      {currentPage === 'cart' && (
        <CartPage 
          cart={cart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          setCurrentPage={setCurrentPage}
        />
      )}
      
      {currentPage === 'about' && <AboutPage />}
      
      {currentPage === 'inventory' && (
        <InventoryPage 
          setCurrentPage={setCurrentPage}
          setSelectedProduct={setSelectedProduct}
        />
      )}
      
      <Footer />
    </div>
  );
}

export default App;
