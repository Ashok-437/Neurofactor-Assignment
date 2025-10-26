import React from "react";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import Footer from "./components/Footer";
import "./styles/globals.css";
import Navbar from "./components/NavBar";
import OfferSection from "./components/OfferSection";
import SpecialsMenuSection from "./components/SpecialsMenuSection";
import TopPicks from "./components/TopPicks";
import Reviews from "./components/Reviews";
import FollowUs from "./components/FollowUs";
import ContactUs from "./components/ContactUs";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <MenuSection />
      <OfferSection />
      <SpecialsMenuSection />
      <TopPicks />
      <Reviews />
      <FollowUs />
      <ContactUs />
      <Footer />
    </>
  );
}

export default App;
