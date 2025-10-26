import React from 'react';
import '../styles/ContactUs.css';

const ContactUs = () => {
  return (
    <section className="contact-us-section-imgtag-bg" id='contact'>
      <img 
        src="/images/pattern.png" 
        alt="Geometric background pattern" 
        className="contact-background-pattern-image" 
      />
      
      <div className="contact-us-content-wrapper">
        <div className="contact-us-header">
          <p className="contact-us-subtitle">CONNECT WITH US</p>
          <h2 className="contact-us-main-title">Contact <span>Us</span></h2>
        </div>

        <div className="contact-info-grid">
          <div className="contact-card">
            <p className="card-title">BOOKING REQUEST</p>
            <p className="card-detail phone-number">0161 795 5502</p>
          </div>

          <div className="contact-card">
            <p className="card-title">LOCATION</p>
            <p className="card-detail">2 Bury Old Road,</p>
            <p className="card-detail">Manchester, M8 9JN</p>
          </div>

          <div className="contact-card">
            <p className="card-title">OPENING HOURS</p>
            <p className="card-detail">Monday to Saturday</p>
            <p className="card-detail">11:00am - 11:30pm</p>
            <p className="card-detail">Sunday 12:00pm - 11:00pm</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;