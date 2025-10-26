import React from "react";
import "../styles/Footer.css";
import { FaGoogle, FaInstagram ,FaTripadvisor , FaFacebook  } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="footer-content-wrapper">
        <div className="footer-brand">
          <img
            src="/images/cafe-italia-logo.png"
            alt="logo"
            className="footer-logo-icon"
          />
        </div>

        <div className="nav">
          <nav className="footer-nav">
            <a href="#home" className="footer-link">
              HOME
            </a>
            <a href="#menu" className="footer-link">
              MENU
            </a>
            <a href="#about" className="footer-link">
              ABOUT
            </a>
            <a href="#contact" className="footer-link">
              CONTACT
            </a>
          </nav>
        </div>

        <div className="footer-socials">
          <a href="https://www.instagram.com/"className="social-icon-link">
            <FaInstagram  size={30} />
          </a>
          <a
            href="https://www.tripadvisor.in/"
            className="social-icon-link"
          >
            <FaTripadvisor  size={30} />
          </a>
          <a
            href="https://www.google.com/"
            className="social-icon-link"
          >
            <FaGoogle size={28}/>
          </a>
          <a
            href="https://www.facebook.com/"
            className="social-icon-link"
          >
            <FaFacebook  size={30} />
          </a>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <p className="copyright-text">
          &copy; 2024 Istanbul Restaurant Manchester. All Rights Reserved |  
           <span className="powered-by">Powered By Foodo</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
