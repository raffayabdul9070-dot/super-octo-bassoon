import React from 'react';
import { motion } from 'framer-motion';

function CartPage({ cart, updateQuantity, removeFromCart, setCurrentPage }) {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50000 ? 0 : 500;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <motion.div 
          className="empty-cart"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Your cart is empty</h2>
          <p>Discover our beautiful collection and find your perfect piece</p>
          <button 
            className="cta-button" 
            onClick={() => {
              setCurrentPage('shop');
              window.scrollTo(0, 0);
            }}
          >
            Start Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-content">
        <motion.h1 
          className="page-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Shopping Cart
        </motion.h1>
        
        <motion.div 
          className="cart-items"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {cart.map((item, index) => (
            <motion.div 
              key={index} 
              className="cart-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <img src={item.image} alt={item.name} className="cart-item-image" />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <div className="cart-item-details">Size: {item.selectedSize}</div>
                <div className="cart-item-price">PKR {item.price.toLocaleString()}</div>
              </div>
              <div className="cart-item-actions">
                <div className="quantity-controls">
                  <button 
                    className="qty-button"
                    onClick={() => updateQuantity(index, -1)}
                  >
                    −
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button 
                    className="qty-button"
                    onClick={() => updateQuantity(index, 1)}
                  >
                    +
                  </button>
                </div>
                <button 
                  className="remove-button"
                  onClick={() => removeFromCart(index)}
                >
                  ✕ Remove
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="cart-summary"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 style={{ marginBottom: '2rem', fontFamily: 'Playfair Display', fontSize: '2rem' }}>
            Order Summary
          </h2>
          <div className="summary-row">
            <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
            <span>PKR {subtotal.toLocaleString()}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'FREE' : `PKR ${shipping.toLocaleString()}`}</span>
          </div>
          {subtotal < 200 && subtotal > 0 && (
            <p style={{ 
              fontSize: '0.9rem', 
              color: 'var(--accent)', 
              marginTop: '1rem',
              fontWeight: '500'
            }}>
              Add PKR {(50000 - subtotal).toLocaleString()} more for free shipping! 🎁
            </p>
          )}
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>PKR {total.toLocaleString()}</span>
          </div>
          <motion.button 
            className="checkout-button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => alert('Proceeding to checkout... 🛍️')}
          >
            Proceed to Checkout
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
        </motion.div>
      </div>
    </div>
  );
}

export default CartPage;
