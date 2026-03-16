import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="hero-section">
        <h1 className="hero-title">Shop Sustainably with EcoBazaarX</h1>
        <p className="hero-subtitle">
          The first e-commerce platform that tracks your carbon footprint in real-time.
          Join the movement towards a greener planet.
        </p>
        <button className="cta-button" onClick={() => navigate('/products')}>
          Start Shopping
        </button>
      </div>
      
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">🌿</div>
          <h3>Carbon Tracking</h3>
          <p>Every product displays its CO2e impact, helping you make informed decisions.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💡</div>
          <h3>Green Nudges</h3>
          <p>We suggest eco-friendly alternatives to help reduce your environmental footprint.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🏅</div>
          <h3>Eco Ratings</h3>
          <p>Products are rated 1-5 based on their local sourcing and manufacturing impact.</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
