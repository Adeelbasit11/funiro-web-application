import React from "react";
import "./OurProducts.css";

const products = [
  {
    title: "Syltherine",
    desc: "Stylish cafe chair",
    price: "Rp 2.500.000",
    image: "/p1.png",
    badge: "-30%",
  },
  {
    title: "Leviosa",
    desc: "Stylish cafe chair",
    price: "Rp 2.500.000",
    image: "/p2.jpg",
  },
  {
    title: "Lolito",
    desc: "Luxury big sofa",
    price: "Rp 7.000.000",
    image: "/p2.png",
    badge: "-50%",
  },
  {
    title: "Respira",
    desc: "Outdoor bar table and stool",
    price: "Rp 500.000",
    image: "/p3.png",
    badge: "New",
  },

   {
    title: "Grifo",
    desc: "Stylish cafe chair",
    price: "Rp 2.500.000",
    image: "/p4.png",
    badge: "-30%",
  },
  {
    title: "Muggo",
    desc: "Stylish cafe chair",
    price: "Rp 2.500.000",
    image: "/p5.png",
  },
  {
    title: "Pingky",
    desc: "Luxury big sofa",
    price: "Rp 7.000.000",
    image: "/p6.png",
    badge: "-50%",
  },
  {
    title: "Respira",
    desc: "Outdoor bar table and stool",
    price: "Rp 500.000",
    image: "/p7.png",
    badge: "New",
  },
];

const OurProducts = () => {
  return (
    <section className="products">
      <h1>Our Products</h1>

      <div className="products-grid">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            {item.badge && <span className="badge">{item.badge}</span>}

            <div className="img-box">
              <img src={item.image} alt={item.title} />

              {/* Hover Overlay */}
              <div className="overlay">
                <button>Add to cart</button>
                <div className="actions">
                  <span>Share</span>
                  <span>Compare</span>
                  <span>Like</span>
                </div>
              </div>
            </div>

            <div className="content">
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
              <h5>{item.price}</h5>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurProducts;
