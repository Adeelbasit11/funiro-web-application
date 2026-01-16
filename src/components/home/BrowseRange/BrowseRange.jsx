import React from "react";
import "./BrowseRange.css";

const categories = [
  {
    title: "Dining",
    image: "/dining.png",
  },
  {
    title: "Living",
    image: "/living.png",
  },
  {
    title: "Bedroom",
    image: "/bedroom.png",
  },
];

const BrowseRange = () => {
  return (
    <section className="range">
      <h2>Browse The Range</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <div className="range-grid">
        {categories.map((item, index) => (
          <div className="range-card" key={index}>
            <img src={item.image} alt={item.title} />
            <h4>{item.title}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BrowseRange;
