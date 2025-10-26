import React, { useEffect, useState } from "react";
import "../styles/SpecialsMenuSection.css";
import { MoveLeft, MoveRight } from "lucide-react";

const specialDishes = [
  {
    title: "Classic Ribeye Steak",
    price: "€30",
    image: "/images/dish1.png", 
    alt: "Classic Ribeye Steak with mashed potatoes",
  },
  {
    title: "Truffle Carbonara",
    price: "€25",
    image: "/images/dish.png", 
    alt: "Creamy truffle carbonara pasta",
  },
  {
    title: "Seafood Risotto",
    price: "€35",
    image: "/images/dish.png",
    alt: "Rich seafood risotto",
  },
];

export default function SpecialsMenuSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(specialDishes.length - 1);
  const [nextIndex, setNextIndex] = useState(1);

  useEffect(() => {
    setPrevIndex((activeIndex - 1 + specialDishes.length) % specialDishes.length);
    setNextIndex((activeIndex + 1) % specialDishes.length);
  }, [activeIndex]);

  const nextSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % specialDishes.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prevIndex) =>
        (prevIndex - 1 + specialDishes.length) % specialDishes.length
    );
  };

  const prevDish = specialDishes[prevIndex];
  const activeDish = specialDishes[activeIndex];
  const nextDish = specialDishes[nextIndex];


  const renderDishCard = (dish, is_active, className_suffix) => (
    <div className={`carousel-slide-static ${className_suffix}`}>
      <div
        className={is_active ? "special-card-center" : "placeholder-item"}
      >
        <div className="image-container">
          <img
            className={is_active ? "special-image" : "placeholder-image"}
            src={dish.image}
            alt={dish.alt}
          />
          {is_active && (
            <div className="price-tag">{dish.price}</div>
          )}
        </div>
        {is_active && (
          <h3 className="special-title">{dish.title}</h3>
        )}
      </div>
      <div className={is_active ? "special-card-overlay" : ""}></div>
    </div>
  );


  return (
    <section className="specials-section">
      <p className="specials-subtitle">OUR MENU</p>
      <h2 className="specials-main-title">
        Our <span>Specials</span>
      </h2>

      <div className="carousel-viewport-static">
        <div className="carousel-track-static">
          
          
          {renderDishCard(prevDish, false, "slide-prev-static")}

          {renderDishCard(activeDish, true, "slide-active-static")}

          {renderDishCard(nextDish, false, "slide-next-static")}
          
        </div>
      </div>

      <div className="specials-navigation">
        <button
          className="nav-arrow left-arrow"
          onClick={prevSlide}
          aria-label="Previous special"
        >
          <MoveLeft />
        </button>
        <button
          className="nav-arrow right-arrow"
          onClick={nextSlide}
          aria-label="Next special"
        >
          <MoveRight />
        </button>
      </div>
    </section>
  );
}