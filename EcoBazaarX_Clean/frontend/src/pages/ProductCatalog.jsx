import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import './ProductCatalog.css';

const ProductCatalog = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products', error);
      // Fallback sample data if backend not running
      setProducts([
        { 
          id: 1, name: 'Eco Cotton T-Shirt', category: 'Apparel', 
          price: 29.99, ecoRating: 5, carbonFootprintKg: 2.1,
          description: '100% organic cotton, sustainably sourced and manufactured.'
        },
        { 
          id: 2, name: 'Plastic Water Bottle', category: 'Accessories', 
          price: 15.00, ecoRating: 1, carbonFootprintKg: 8.5,
          description: 'Standard plastic bottle. High environmental impact.'
        },
        { 
          id: 3, name: 'Bamboo Cutlery Set', category: 'Home', 
          price: 12.50, ecoRating: 4, carbonFootprintKg: 1.5,
          description: 'Reusable bamboo set with carrying pouch.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (product) => {
    try {
      await api.post('/cart/add', { productId: product.id, quantity: 1 });
      alert('Product added to cart!');
    } catch (error) {
      console.error('Failed to add to cart', error);
      alert('Please login to add items to cart.');
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="catalog-container">
      <header className="catalog-header">
        <h2>Sustainable Collection</h2>
        <p>Make every purchase count towards a better future.</p>
      </header>
      
      <div className="product-grid">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={handleAddToCart} 
          />
        ))}
      </div>
    </div>
  );
};

export default ProductCatalog;
