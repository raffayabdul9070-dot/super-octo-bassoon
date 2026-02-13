import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';

function InventoryPage({ setCurrentPage, setSelectedProduct }) {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['all', ...new Set(PRODUCTS.map(p => p.category))];

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = filter === 'all' || product.category === filter;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalStock = PRODUCTS.reduce((sum, p) => sum + p.stock, 0);
  const totalValue = PRODUCTS.reduce((sum, p) => sum + (p.stock * p.price), 0);
  const lowStock = PRODUCTS.filter(p => p.stock < 15).length;

  return (
    <div className="inventory-page">
      {/* Header Section */}
      <section className="inventory-header">
        <div className="container">
          <h1 className="page-title">Inventory Management</h1>
          <p className="page-subtitle">Track and manage your product stock</p>
          
          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📦</div>
              <div className="stat-info">
                <h3>{PRODUCTS.length}</h3>
                <p>Total Products</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-info">
                <h3>{totalStock}</h3>
                <p>Items in Stock</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-info">
                <h3>PKR {totalValue.toLocaleString()}</h3>
                <p>Total Value</p>
              </div>
            </div>
            <div className="stat-card alert">
              <div className="stat-icon">⚠️</div>
              <div className="stat-info">
                <h3>{lowStock}</h3>
                <p>Low Stock Items</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="inventory-filters">
        <div className="container">
          <div className="filter-bar">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            
            <div className="category-filters">
              {categories.map(category => (
                <button
                  key={category}
                  className={`filter-btn ${filter === category ? 'active' : ''}`}
                  onClick={() => setFilter(category)}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Inventory Table */}
      <section className="inventory-table-section">
        <div className="container">
          <div className="table-wrapper">
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Tags</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map(product => (
                  <tr key={product.id} className={product.stock < 15 ? 'low-stock-row' : ''}>
                    <td>
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="inventory-thumbnail"
                      />
                    </td>
                    <td className="product-name-cell">{product.name}</td>
                    <td>{product.category}</td>
                    <td className="price-cell">PKR {product.price.toLocaleString()}</td>
                    <td className="stock-cell">
                      <span className={`stock-badge ${product.stock < 15 ? 'low' : 'normal'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                        {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </td>
                    <td className="tags-cell">
                      {product.tags && product.tags.map((tag, idx) => (
                        <span key={idx} className="product-tag">{tag}</span>
                      ))}
                    </td>
                    <td>
                      <button 
                        className="action-btn view-btn"
                        onClick={() => {
                          setSelectedProduct(product);
                          setCurrentPage('product');
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="no-results">
              <p>No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default InventoryPage;
