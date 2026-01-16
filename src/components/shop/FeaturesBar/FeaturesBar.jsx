import React from "react";
import "./FeaturesBar.css";

const features = [
  {
    icon: "/Group.png",
    title: "High Quality",
    desc: "crafted from top materials",
  },
  {
    icon: "/guarantee.png",
    title: "Warranty Protection",
    desc: "Over 2 years",
  },
  {
    icon: "/shipping.png",
    title: "Free Shipping",
    desc: "Order over 150 $",
  },
  {
    icon: "/support.png",
    title: "24 / 7 Support",
    desc: "Dedicated support",
  },
];

const FeaturesBar = () => {
  return (
    <section className="features">
      <div className="features-container">
        {features.map((item, index) => (
          <div className="feature-item" key={index}>
            <img src={item.icon} alt={item.title} />
            <div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesBar;
