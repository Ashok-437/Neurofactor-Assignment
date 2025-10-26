import React from "react";
import "../styles/Hero.css";
import { MoveRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <video
        className="hero-video"
        src="/images/Hero.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">
          Welcome To <br /> Cafe Italia
        </h1>
        <div className="btn-menu-container">
          <button className="btn-menu">
            <h3>VIEW MENU</h3> <MoveRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}

