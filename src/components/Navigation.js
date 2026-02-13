import React, { useState, useEffect } from 'react';

function Navigation({ currentPage, setCurrentPage, cartCount }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <div className="nav-content">
        <div className="logo" onClick={() => setCurrentPage('home')}>
          <span className="accent-text">SM</span> SALES
        </div>
        <ul className="nav-links">
          <li>
            <button 
              className={currentPage === 'home' ? 'active' : ''} 
              onClick={() => setCurrentPage('home')}
            >
              Home
            </button>
          </li>
          <li>
            <button 
              className={currentPage === 'shop' ? 'active' : ''} 
              onClick={() => setCurrentPage('shop')}
            >
              Shop
            </button>
          </li>
          <li>
            <button 
              className={currentPage === 'about' ? 'active' : ''} 
              onClick={() => setCurrentPage('about')}
            >
              About
            </button>
          </li>
          <li>
            <button 
              className={currentPage === 'inventory' ? 'active' : ''} 
              onClick={() => setCurrentPage('inventory')}
            >
              Inventory
            </button>
          </li>
        </ul>
        <div className="cart-icon" onClick={() => setCurrentPage('cart')}>
          🛍️
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
