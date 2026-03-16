import React from 'react';
import './EcoBadges.css';

const EcoBadges = ({ ecoRating }) => {
  // We can render different UI based on the rating.
  // Assuming ecoRating is between 1 and 5
  
  const getBannerText = () => {
    switch(ecoRating) {
      case 5: return "🏅 Platinum Eco-Friendly";
      case 4: return "🥈 Gold Eco-Friendly";
      case 3: return "🥉 Silver Eco-Friendly";
      default: return "🌱 Standard Impact";
    }
  };

  const getBannerColor = () => {
    switch(ecoRating) {
      case 5: return "platinum";
      case 4: return "gold";
      case 3: return "silver";
      default: return "standard";
    }
  }

  return (
    <div className={`eco-badge-container ${getBannerColor()}`}>
      <span className="badge-text">{getBannerText()}</span>
    </div>
  );
};

export default EcoBadges;
