import React from 'react';

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <h3>SM Sales</h3>
          <p>Timeless elegance for the modern woman. Discover curated collections that celebrate your unique style.</p>
          <div className="social-links">
            <div className="social-icon">f</div>
            <div className="social-icon">i</div>
            <div className="social-icon">p</div>
            <div className="social-icon">t</div>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>Shop</h3>
          <a href="#new-arrivals">New Arrivals</a>
          <a href="#dresses">Dresses</a>
          <a href="#tops">Tops & Blouses</a>
          <a href="#outerwear">Outerwear</a>
          <a href="#sale">Sale</a>
        </div>
        
        <div className="footer-section">
          <h3>Customer Service</h3>
          <a href="#contact">Contact Us</a>
          <a href="#shipping">Shipping & Returns</a>
          <a href="#size-guide">Size Guide</a>
          <a href="#faq">FAQs</a>
          <a href="#track-order">Track Order</a>
        </div>
        
        <div className="footer-section">
          <h3>Company</h3>
          <a href="#about">About Us</a>
          <a href="#careers">Careers</a>
          <a href="#sustainability">Sustainability</a>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2026 SM Sales. All rights reserved. Crafted with elegance and passion.</p>
      </div>
    </footer>
  );
}

export default Footer;
