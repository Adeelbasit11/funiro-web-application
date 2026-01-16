import React from "react";
import "./FurniroGallery.css";

const images = [
  "/p1.png",
  "/p2.png",
  "/p3.png",
  "/p4.png",
  "/p5.png",
  "/p6.png",
  "/p7.png",
  "/p2.jpg",
  "/p1.png",
];

const FurniroGallery = () => {
  return (
    <section className="gallery">
      <p className="gallery-subtitle">Share your setup with</p>
      <h2 className="gallery-title">#FurniroFurniture</h2>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <div className={`gallery-item item-${index + 1}`} key={index}>
            <img src={img} alt="Furniture setup" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FurniroGallery;
