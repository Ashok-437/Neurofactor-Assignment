import React from "react";
import "../styles/MenuSection.css";
import { MoveRight } from "lucide-react";

export default function MenuSection() {

  const menuCategories = [
    {
      title: "Italian dishes",
      image: "images/italian-dishes.jpg", 
      alt: "Plate of Italian pasta dishes",
    },
    {
      title: "Pastry",
      image: "images/pastry.jpg",
      alt: "Chocolate brownie with ice cream",
    },
    {
      title: "Coffee",
      image: "images/coffee.png",
      alt: "Espresso being poured into a cup",
    },
  ];

  return (
    <section className="menu-showcase" id="menu">
      <p className="subtitle">EXPLORE MENU</p>
      <h2 className="section-title">Our Menu</h2>

      <div className="menu-grid">
        {menuCategories.map((category, index) => (
          // Use a component for reusability and clean styling
          <MenuCard
            key={index}
            title={category.title}
            image={category.image}
            alt={category.alt}
          />
        ))}
      </div>

      {/* Primary button at the bottom */}
      <div className="btn-menu-container">
        <button className="btn-menu">
          <h3>VIEW MENU</h3> <MoveRight size={20} />
        </button>
      </div>
    </section>
  );
}

// Reusable Card Component for better structure and animation encapsulation
const MenuCard = ({ title, image, alt }) => {
  return (
    <div className="menu-card-item">
      <div className="card-image-wrapper">
        <img src={image} alt={alt} className="card-image" />
        <div className="card-overlay"></div>
      </div>

      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <button className="btn-card-link">VIEW MENU</button>
      </div>
    </div>
  );
};

