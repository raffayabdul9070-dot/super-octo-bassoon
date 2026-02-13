import React, { useState } from 'react';
import { motion } from 'framer-motion';

function ProductDetail({ product, addToCart, setCurrentPage }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [mainImage, setMainImage] = useState(product.image);

  const handleAddToCart = () => {
    addToCart({ ...product, selectedSize });
    alert('✨ Added to cart successfully!');
  };

  return (
    <div className="product-detail-page">
      <div className="product-detail-grid">
        <motion.div 
          className="product-gallery"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src={mainImage} 
            alt={product.name} 
            className="main-product-image-detail" 
          />
          {product.images && product.images.length > 0 && (
            <div className="thumbnail-grid">
              <img 
                src={product.image} 
                alt="Main" 
                className={`thumbnail ${mainImage === product.image ? 'active' : ''}`}
                onClick={() => setMainImage(product.image)}
              />
              {product.images.map((img, i) => (
                <img 
                  key={i}
                  src={img} 
                  alt={`View ${i+1}`} 
                  className={`thumbnail ${mainImage === img ? 'active' : ''}`}
                  onClick={() => setMainImage(img)}
                />
              ))}
            </div>
          )}
        </motion.div>

        <motion.div 
          className="product-detail-info"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="product-detail-category">{product.category}</div>
          <h1 className="product-detail-title">{product.name}</h1>
          <div className="product-detail-price">PKR {product.price.toLocaleString()}</div>
          <p className="product-detail-description">{product.description}</p>

          <div className="size-selector">
            <label className="size-label">Select Size</label>
            <div className="size-options">
              {product.sizes.map(size => (
                <button
                  key={size}
                  className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <motion.button 
            className="add-to-cart-btn" 
            onClick={handleAddToCart}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Add to Cart
          </motion.button>

          <motion.button 
            className="cta-button" 
            style={{
              marginTop: '1rem', 
              background: 'transparent', 
              border: '2px solid var(--primary)', 
              color: 'var(--primary)',
              width: '100%'
            }}
            onClick={() => {
              setCurrentPage('shop');
              window.scrollTo(0, 0);
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Continue Shopping
          </motion.button>

          <div style={{ marginTop: '3rem', padding: '2rem', background: 'var(--light)', borderRadius: '4px' }}>
            <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Product Details</h4>
            <ul style={{ lineHeight: '2', color: 'var(--text-light)' }}>
              <li>Premium quality materials</li>
              <li>Professional dry clean recommended</li>
              <li>Imported</li>
              <li>True to size fit</li>
              <li>Free shipping on orders over $200</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ProductDetail;
