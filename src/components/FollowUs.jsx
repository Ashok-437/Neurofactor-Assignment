import React from 'react';
import '../styles/FollowUs.css';
import { FaInstagram } from "react-icons/fa";

const galleryImages = [
  { src: '/images/gallery1.png', alt: 'Exterior of a restaurant at dusk' },
  { src: '/images/gallery2.png', alt: 'Chef serving a dish' },
  { src: '/images/gallery3.png', alt: 'Pasta dish with fish' },
  { src: '/images/gallery4.png', alt: 'Chocolate cake with ice cream' },
  { src: '/images/gallery5.png', alt: 'Waffle with fruits and cream' },
  { src: '/images/gallery6.png', alt: 'Assortment of small dishes' },
  { src: '/images/gallery7.png', alt: 'Restaurant exterior in snow' },
  { src: '/images/gallery8.png', alt: 'Cocktail in a glass' },
];

const FollowUs = () => {
  return (
    <section className="follow-us-section-container">
      <div className="follow-us-header">
        <div className="follow-us-text-content">
          <p className="follow-us-subtitle">GALLEY</p>
          <h2 className="follow-us-main-title">follow us</h2>
        </div>
        <a 
          href="https://www.instagram.com/"
          className="instagram-button"
        >
          <FaInstagram size={20} />
          <span>CHECK OUT OUR INSTAGRAM</span>
        </a>
      </div>

      <div className="instagram-grid">
        {galleryImages.map((image, index) => (
          <div className="grid-item" key={index}>
            <img src={image.src} alt={image.alt} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FollowUs;