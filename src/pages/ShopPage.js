import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PRODUCTS } from '../data/products';

function ShopPage({ setCurrentPage, setSelectedProduct }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Dresses', 'Tops', 'Outerwear', 'Skirts', 'Pants'];
  
  const filteredProducts = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  // Scroll animation
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.product-card');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [filteredProducts]);

  return (
    <section className="products-section" style={{ paddingTop: '10rem' }}>
      <div className="section-header">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Collection
        </motion.h2>
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Handpicked pieces for the modern woman
        </motion.p>
      </div>

      <motion.div 
        className="filter-bar"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '1.5rem', 
          marginBottom: '4rem',
          flexWrap: 'wrap'
        }}
      >
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-button ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
            style={{
              padding: '0.8rem 2rem',
              background: filter === cat ? 'var(--primary)' : 'transparent',
              border: '2px solid var(--primary)',
              color: filter === cat ? 'var(--cream)' : 'var(--primary)',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontSize: '0.9rem',
              borderRadius: '4px'
            }}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      <div className="products-grid">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            className="product-card"
            style={{ 
              opacity: 0, 
              transform: 'translateY(50px)', 
              transition: `all 0.6s ease ${index * 0.1}s` 
            }}
            whileHover={{ y: -15 }}
            onClick={() => {
              setSelectedProduct(product);
              setCurrentPage('product');
              window.scrollTo(0, 0);
            }}
          >
            <div className="product-image-container">
              <img src={product.image} alt={product.name} className="product-image" />
              <div className="product-overlay">
                <button className="quick-view-btn">View Details</button>
              </div>
            </div>
            <div className="product-info">
              <div className="product-category">{product.category}</div>
              <h3 className="product-name">{product.name}</h3>
              <div className="product-price">PKR {product.price.toLocaleString()}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default ShopPage;
