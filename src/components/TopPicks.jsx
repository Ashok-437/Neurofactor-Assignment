import React, { useEffect, useState } from "react";
import "../styles/TopPicks.css";
import { MoveLeft, MoveRight } from "lucide-react";

const monthlyHighlights = [
  {
    name: "Adana Kebab",
    price: "€ 120",
    image: "/images/adana-cabab.png",
    alt: "Adana Kebab",
  },
  {
    name: "Meze Platter",
    price: "€ 120",
    image: "/images/maze-platter.png",
    alt: "Meze Platter",
  },
  {
    name: "Baklava",
    price: "€ 120",
    image: "/images/baklava.png",
    alt: "Baklava",
  },
  {
    name: "Kebab Platter",
    price: "€ 120",
    image: "/images/kabab-platter.png",
    alt: "Kebab Platter",
  },
];

export default function TopPicks() {
  return (
    <>
      <section className="monthly-highlights-section">
        <div className="monthly-highlights-container">
          <header className="header-section">
            <p className="top-picks-text">OUR TOP PICKS THIS MONTH</p>
            <h1 className="main-title">
              Monthly <span>Highlights</span>
            </h1>
          </header>
          <div className="highlights-grid">
            {monthlyHighlights.map((dish, index) => (
              <div className="highlight-card" key={index}>
                <div className="card-image-wrapper">
                  <img src={dish.image} alt={dish.alt} className="card-image" />
                  <div
                    className="placeholder-image"
                    aria-label={dish.alt}
                  ></div>
                </div>
                <div className="card-details">
                  <h2 className="dish-name">{dish.name}</h2>
                  <p className="dish-price">{dish.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="heroine-section-imgtag">
        <img
          src="/images/bg.png"
          alt="Outdoor dining area at a restaurant"
          className="heroine-background-image"
        />
        <div className="heroine-overlay"></div>
        <div className="heroine-content-imgtag">
          <p className="heroine-subtitle">BOOKING</p>
          <h1 className="heroine-title">
            Private &<br />
            Group Dining
          </h1>
          <p className="heroine-description">
            At Bavette, we specialize in creating memorable dining experiences,
            whether you’re seeking an intimate gathering or a grand celebration.
            Our private and group dining options are designed to meet your
            unique needs with personalized service, exceptional food, and a
            welcoming atmosphere.
          </p>
          <button className="book-now-button">
            BOOK NOW
            <MoveRight size={20} />
          </button>
        </div>
      </section>
    </>
  );
}
