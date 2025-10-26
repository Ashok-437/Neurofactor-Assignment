import React from "react";
import "../styles/NavBar.css";
import {MapPin, Clock,Mail, MoveRight ,Phone} from "lucide-react"


export default function Navbar() {
  return (
    // Wrapper for both the top bar and main nav bar
    <header className="header-wrapper">
      {/* 1. Top Info Bar */}
      <div className="top-bar">
        <div className="top-bar-left">
          <div className="top-bar-child"><MapPin color="#CCAD64" size={12} /> 2 Bury Old Road, Manchester, M8 9JN</div>
          <div className="top-bar-child"><Clock color="#CCAD64" size={12} /> Mon-Sat 11am - 11:30pm, Sun 12pm - 11pm</div>
        </div>
        <div className="top-bar-left">
          <div className="top-bar-child"><Phone color="#CCAD64" size={12} /> 0161 795 5502</div>
          <div className="top-bar-child"><Mail  color="#CCAD64" size={12} /> reservations@istanbulrestaurantmanchester.co.uk</div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <nav className="main-navbar">
        <ul className="nav-links">
          <li><a href="#home">HOME</a></li>
          <li><a href="#menu">MENU</a></li>
          <li><a href="#about">ABOUT</a></li>
          <li><a href="#contact">CONTACT</a></li>
        </ul>

        <div className="nav-logo-container">
          {/* Note: The logo has a graphic element above the text "Cafe Italia" */}
          <img src="images/cafe-italia-logo.png" alt="Cafe Italia Logo" className="nav-logo" />
        </div>

        <div>
          <button className="btn-book-table">
            <h3>BOOK TABLE</h3> <MoveRight size={20}/>
          </button>
        </div>
      </nav>
    </header>
  );
}