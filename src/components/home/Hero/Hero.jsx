import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">New Arrival</span>
        <h1>
          Discover Our <br /> New Collection
        </h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Ut elit tellus, luctus nec ullamcorper mattis.
        </p>
        <button className="hero-btn">BUY NOW</button>
      </div>
    </section>
  );
};

export default Hero;
