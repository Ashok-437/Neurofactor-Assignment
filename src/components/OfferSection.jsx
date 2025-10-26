import React from "react";
import "../styles/OfferSection.css"; 


const OfferCard = ({ image, title, description, animationDelay }) => {
  return (
    <div 
      className="offer-card" 
      style={{ animationDelay: `${animationDelay}s` }} 
    >
      <img src={image} alt={title} className="offer-card-image" />
      <div className="offer-card-overlay"></div>
      <div className="offer-card-content">
        <h3 className="offer-card-title">{title}</h3>
        <p className="offer-card-description">{description}</p>
      </div>
    </div>
  );
};

export default function OfferSection() {
  const offersData = [
    {
      image: "images/food.png", 
      title: "Food",
      description:
        "Barette was born from a passion for bringing the finest cuts of beef to the table, with a commitment to sustainability and premium quality. Every dish is a labor of love, crafted by our expert chefs to tantalize your taste buds.",
      animationDelay: 0.1,
    },
    {
      image: "images/drinks.png",
      title: "Drinks",
      description:
        "Barette was born from a passion for bringing the finest cuts of beef to the table, with a commitment to sustainability and premium quality. Every dish is a labor of love, crafted by our expert chefs to tantalize your taste buds.",
      animationDelay: 0.2,
    },
    {
      image: "images/atmosphere.png",
      title: "Atmosphere",
      description:
        "Barette was born from a passion for bringing the finest cuts of beef to the table, with a commitment to sustainability and premium quality. Every dish is a labor of love, crafted by our expert chefs to tantalize your taste buds.",
      animationDelay: 0.3,
    },
  ];

  return (
    <section className="offer-section" id="about">
      <p className="offer-subtitle">WE OFFER</p>
      <h2 className="offer-main-title">Unforgettable <br/> Dining <span>Experience</span></h2>

      <div className="offer-cards-container">
        {offersData.map((offer, index) => (
          <OfferCard 
            key={index}
            image={offer.image}
            title={offer.title}
            description={offer.description}
            animationDelay={offer.animationDelay}
          />
        ))}
      </div>
    </section>
  );
}