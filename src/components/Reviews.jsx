import React, {  useState } from "react";
import "../styles/Reviews.css";
import { MoveLeft, MoveRight, Star } from "lucide-react"; 
const reviewsData = [
  {
    name: "Anna Mathew",
    time: "one day ago",
    rating: 5,
    text: "Bavette delivers an unforgettable steak experience! The food, service, and ambiance are second to none. We will definitely be coming back. We booked private dining for our",
    avatar: "/images/anna.jpg",
  },
  {
    name: "Gerrin Tom",
    time: "one day ago",
    rating: 4,
    text: "We booked private dining for our anniversary, and everything was perfect. The steak was melt-in-your-mouth delicious, and the staff was amazing!",
    avatar: "/images/tom.jpg",
  },
  {
    name: "Mery Elza",
    time: "one day ago",
    rating: 5,
    text: "Best steak I've ever had! The quality of the meat was outstanding, and the truffle fries were to die for. Highly recommend!",
    avatar: "/images/elza.jpg",
  },
  {
    name: "John Doe", 
    time: "two days ago",
    rating: 4,
    text: "Great atmosphere and fantastic cocktails. The menu has a lot of great options. Service was quick and attentive. Will visit again soon.",
    avatar: "/images/tom.jpg",
  },
];

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalReviews = reviewsData.length;
  const nextSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % totalReviews);
  };

  const prevSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + totalReviews) % totalReviews);
  };

  // Helper function to render the star icons
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star
          key={i}
          fill={i < rating ? "#CCAD64" : "transparent"} 
          stroke={i < rating ? "#CCAD64" : "#333"} 
          size={20}
          className="star-icon"
        />
      );
    }
    return <div className="rating-stars">{stars}</div>;
  };

  
  const renderReviewCard = (review) => (
    <div className="review-card" key={review.name}>
      <div className="review-header">
        <img 
          src={review.avatar} 
          alt={`${review.name}`} 
          className="review-avatar-placeholder" 
        />
        <div className="reviewer-info">
          <h3 className="reviewer-name">{review.name}</h3>
          <p className="review-time">{review.time}</p>
        </div>
      </div>
      
      {renderStars(review.rating)}
      
      <p className="review-text">{review.text}</p>
    </div>
  );
  const visibleReviews = [];
  for (let i = 0; i < 3; i++) {
    const reviewIndex = (activeIndex + i) % totalReviews;
    visibleReviews.push(reviewsData[reviewIndex]);
  }

  return (
    <section className="reviews-section-container">
      <p className="reviews-subtitle">REVIEWS</p>
      <h2 className="reviews-main-title">Hear Our <span>Guests</span></h2>

      <div className="carousel-viewport-reviews">
        <div 
          className="carousel-track-reviews"
          style={{ transform: `translateX(calc(-${activeIndex} * (100% / 3)))` }}
        >
          {reviewsData.map(renderReviewCard)}
        </div>
      </div>

      <div className="reviews-navigation">
        <button
          className="nav-arrow"
          onClick={prevSlide}
        >
          <MoveLeft size={30} />
        </button>
        <button
          className="nav-arrow"
          onClick={nextSlide}
        >
          <MoveRight size={30} />
        </button>
      </div>
    </section>
  );
}