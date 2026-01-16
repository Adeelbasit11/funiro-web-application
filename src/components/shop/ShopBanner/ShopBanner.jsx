import React from "react";
import "./ShopBanner.css";

const ShopBanner = ({page}) => {
  return (
    <section className="shop-banner">
      <div className="shop-banner-content">
        <h1>{page}</h1>
        <p>
          Home <span>›</span> {page}
        </p>
      </div>
    </section>
  );
};

export default ShopBanner;
