import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import GreenNudge from '../components/GreenNudge';
import './CartPage.css';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alternative, setAlternative] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await api.get('/cart');
      setCartItems(response.data);
      checkAlternatives(response.data);
    } catch (error) {
      console.error('Error fetching cart', error);
      // Sample data
      setCartItems([
        { 
          id: 101, 
          product: { id: 2, name: 'Plastic Water Bottle', price: 15.00, carbonFootprintKg: 8.5, category: 'Accessories' },
          quantity: 1 
        }
      ]);
      checkAlternatives([{ product: { id: 2, category: 'Accessories', carbonFootprintKg: 8.5 } }]);
    } finally {
      setLoading(false);
    }
  };

  const checkAlternatives = async (items) => {
    // Find item with highest carbon footprint
    const highImpactItem = items.reduce((prev, current) => 
      (prev.product?.carbonFootprintKg > current.product?.carbonFootprintKg) ? prev : current, {});
    
    if (highImpactItem.product?.carbonFootprintKg > 5.0) {
      try {
        const response = await api.get(`/products/${highImpactItem.product.id}/green-alternative`);
        if (response.data) {
          setAlternative(response.data);
        }
      } catch (e) {
        // Fallback nudge
        setAlternative({ 
            id: 4, name: 'Stainless Steel Flask', 
            carbonFootprintKg: 0.8, price: 22.00 
        });
      }
    }
  };

  const handleSwitch = (altProduct) => {
    // Logic to replace high impact item with alternative
    alert(`Great choice! Switching to ${altProduct.name} will save emissions.`);
    setAlternative(null);
    // In a real app, you'd call API to remove old and add new
  };

  const totalAmount = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const totalCarbon = cartItems.reduce((sum, item) => sum + (item.product.carbonFootprintKg * item.quantity), 0);

  if (loading) return <div>Loading cart...</div>;

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <button onClick={() => navigate('/products')}>Shop Now</button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-list">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item-row">
                <div className="item-info">
                  <h3>{item.product.name}</h3>
                  <p className="item-price">${item.product.price.toFixed(2)} x {item.quantity}</p>
                </div>
                <div className="item-impact">
                  <span className="impact-text">{ (item.product.carbonFootprintKg * item.quantity).toFixed(2) } kg CO₂e</span>
                </div>
              </div>
            ))}
            
            {alternative && (
              <GreenNudge 
                alternativeProduct={alternative} 
                onSwitch={handleSwitch} 
              />
            )}
          </div>
          
          <div className="cart-summary-box">
            <h3>Order Summary</h3>
            <div className="summary-line">
              <span>Subtotal</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
            <div className="summary-line highlight">
              <span>Total Emissions</span>
              <span>{totalCarbon.toFixed(2)} kg CO₂e</span>
            </div>
            <button className="checkout-btn" onClick={() => navigate('/checkout')}>
               Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
