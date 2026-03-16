import React from 'react';
import './ProductCard.css';
import { Leaf } from 'lucide-react';

const ProductCard = ({ product, onAddToCart, showAddBtn = true }) => {
  const isHighFootprint = product.carbonFootprintKg > 5.0;

  return (
    <div className="product-card">
      {product.imageUrl && <img src={product.imageUrl} alt={product.name} className="product-image" />}
      <div className="product-content">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-desc">{product.description}</p>
        
        <div className="product-meta">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <div className="eco-rating-badge">
             ⭐ {product.ecoRating}/5
          </div>
        </div>
        
        <div className={`footprint-badge ${isHighFootprint ? 'red' : 'green'}`}>
          <Leaf size={14} /> {product.carbonFootprintKg.toFixed(2)} kg CO₂e
        </div>

        {showAddBtn && (
          <button className="add-to-cart-btn" onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
