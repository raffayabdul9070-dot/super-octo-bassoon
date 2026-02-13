import React from 'react';
import { motion } from 'framer-motion';

function AboutPage() {
  return (
    <div className="about-page">
      <motion.div 
        className="about-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>About SM Sales</h1>
        <p className="subtitle">Where elegance meets sophistication</p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p>
            Founded with a passion for timeless elegance, SM Sales brings you carefully curated 
            women's fashion that celebrates sophistication and style. Each piece in our collection 
            is selected for its quality, design, and ability to make you feel confident and beautiful.
          </p>
          
          <p>
            We believe that fashion should be an expression of your unique personality. Our collections 
            feature luxurious fabrics, impeccable tailoring, and designs that transcend trends. From 
            classic essentials to statement pieces, we offer clothing that empowers women to look and 
            feel their best.
          </p>
          
          <p>
            Every garment is thoughtfully chosen to ensure the highest standards of quality and 
            craftsmanship. We work with skilled artisans and premium materials to create pieces 
            that will be treasured for years to come. Our commitment to excellence extends beyond 
            our products to include exceptional customer service and a seamless shopping experience.
          </p>

          <p>
            At SM Sales, we understand that true style is about more than just clothing—it's about 
            confidence, self-expression, and feeling authentically yourself. Whether you're dressing 
            for a special occasion or everyday elegance, we're here to help you discover pieces that 
            celebrate your individual beauty.
          </p>
          
          <p style={{ fontWeight: 600, color: 'var(--accent)', marginTop: '3rem' }}>
            Thank you for choosing SM Sales. We're honored to be part of your style journey.
          </p>
        </motion.div>

        <motion.div 
          style={{ textAlign: 'center', marginTop: '5rem' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button 
            className="cta-button" 
            onClick={() => window.scrollTo(0, 0)}
          >
            Explore Our Collection
          </button>
        </motion.div>

        <motion.div 
          style={{ 
            marginTop: '6rem', 
            padding: '3rem', 
            background: 'white', 
            borderRadius: '4px',
            boxShadow: '0 5px 30px rgba(0,0,0,0.08)'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 style={{ marginBottom: '2rem', textAlign: 'center', fontSize: '2.5rem' }}>Our Values</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '2rem',
            marginTop: '3rem'
          }}>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ 
                color: 'var(--accent)', 
                marginBottom: '1rem',
                fontSize: '1.5rem'
              }}>Quality</h3>
              <p style={{ color: 'var(--text-light)' }}>
                We never compromise on the quality of our materials and craftsmanship.
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ 
                color: 'var(--accent)', 
                marginBottom: '1rem',
                fontSize: '1.5rem'
              }}>Sustainability</h3>
              <p style={{ color: 'var(--text-light)' }}>
                Committed to ethical practices and environmentally conscious choices.
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ 
                color: 'var(--accent)', 
                marginBottom: '1rem',
                fontSize: '1.5rem'
              }}>Style</h3>
              <p style={{ color: 'var(--text-light)' }}>
                Timeless designs that celebrate individual beauty and confidence.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default AboutPage;
