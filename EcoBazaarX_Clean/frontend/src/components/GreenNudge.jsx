import React from 'react';
import './GreenNudge.css';
import { Leaf, ArrowRight } from 'lucide-react';

const GreenNudge = ({ onSwitch, alternativeProduct }) => {
  if (!alternativeProduct) return null;

  return (
    <div className="green-nudge-container">
      <div className="nudge-icon">
        <Leaf size={24} color="#166534" />
      </div>
      <div className="nudge-content">
        <h4>High Emissions Detected</h4>
        <p>
          We noticed an item with a high carbon footprint in your cart. 
          Consider switching to <strong>{alternativeProduct.name}</strong> 
          ({alternativeProduct.carbonFootprintKg} kg CO₂e) to reduce your impact!
        </p>
      </div>
      <button className="switch-btn" onClick={() => onSwitch(alternativeProduct)}>
        Switch <ArrowRight size={16} />
      </button>
    </div>
  );
};

export default GreenNudge;
