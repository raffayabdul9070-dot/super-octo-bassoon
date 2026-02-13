import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PRODUCTS } from '../data/products';

function HomePage({ setCurrentPage, setSelectedProduct }) {
  const heroRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Dress images for slider
  const dressImages = [
    'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=700&fit=crop',
    'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=700&fit=crop',
    'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&h=700&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=700&fit=crop'
  ];

  // Auto-rotate slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % dressImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [dressImages.length]);

  // Scroll animation for elements
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.scroll-animate');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <>
      {/* Hero Section with Parallax */}
      <section className="hero-section" ref={heroRef}>
        <div className="hero-content">
          <motion.div 
            className="hero-text"
            style={{ opacity }}
          >
            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Spring Collection 2026
            </motion.p>
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Embrace Your
              <br />
              Elegance
            </motion.h1>
            <motion.p 
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Discover timeless pieces that celebrate your unique style. 
              Curated collections for the modern, sophisticated woman.
            </motion.p>
            <motion.button 
              className="cta-button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              onClick={() => setCurrentPage('shop')}
            >
              Explore Collection
            </motion.button>
          </motion.div>

          <div className="hero-visual">
            {/* Main central image - dress slider */}
            <motion.div style={{ y: y2 }} className="hero-slider">
              {dressImages.map((img, idx) => (
                <motion.img
                  key={idx}
                  src={img}
                  alt={`Featured Dress ${idx + 1}`}
                  className="main-product-image"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: currentSlide === idx ? 1 : 0,
                    scale: currentSlide === idx ? 1 : 0.8
                  }}
                  transition={{ duration: 0.7 }}
                  style={{
                    position: idx === 0 ? 'relative' : 'absolute',
                    top: 0,
                    left: 0
                  }}
                />
              ))}
              {/* Slider dots */}
              <div className="slider-dots">
                {dressImages.map((_, idx) => (
                  <button
                    key={idx}
                    className={`slider-dot ${currentSlide === idx ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(idx)}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="products-section">
        <div className="section-header scroll-animate" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s ease' }}>
          <h2 className="section-title">What's in Our Collection</h2>
          <p className="section-subtitle">Handpicked pieces that define elegance</p>
        </div>

        <div className="products-grid">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              className="product-card scroll-animate"
              style={{ 
                opacity: 0, 
                transform: 'translateY(50px)', 
                transition: `all 0.8s ease ${index * 0.2}s` 
              }}
              whileHover={{ y: -15 }}
              onClick={() => {
                setSelectedProduct(product);
                setCurrentPage('product');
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

        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <button className="cta-button" onClick={() => setCurrentPage('shop')}>
            View All Products
          </button>
        </div>
      </section>

      {/* Testimonials Section (like "Let's see what others say" in the video) */}
      <section className="testimonials-section">
        <div className="testimonials-grid">
          <div className="testimonials-content scroll-animate" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s ease' }}>
            <h2>Let's see what our customers say</h2>
            <p>
              "SM Sales has completely transformed my wardrobe. Every piece I've purchased 
              is not just beautiful, but also incredibly well-made and comfortable. 
              The attention to detail is exceptional."
            </p>
            <p style={{ fontWeight: 600, color: 'var(--primary)', marginTop: '1.5rem' }}>
              - Sarah Mitchell, Fashion Blogger
            </p>
            <div className="testimonial-avatars">
              <div className="avatar" style={{ background: '#D4AF37', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>👩</div>
              <div className="avatar" style={{ background: '#8B4513', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>👩</div>
              <div className="avatar" style={{ background: '#E8C4B8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>👩</div>
            </div>
          </div>

          <div className="testimonial-visual scroll-animate" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s ease 0.2s' }}>
            <motion.img
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'%3E%3Crect fill='%23F5F1E8' width='400' height='500' rx='200'/%3E%3Cellipse cx='200' cy='250' rx='150' ry='180' fill='%238B4513' opacity='0.2'/%3E%3Ctext x='200' y='260' font-family='serif' font-size='24' fill='%232C1810' text-anchor='middle'%3EHappy Customers%3C/text%3E%3C/svg%3E"
              alt="Customer testimonial"
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover',
                borderRadius: '300px 300px 0 0',
                boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
              }}
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-content scroll-animate" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s ease' }}>
          <h2>Stay in Style</h2>
          <p>Subscribe to receive exclusive offers, style tips, and early access to new collections</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email address" />
            <button>Subscribe</button>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
