import React, { useState, useEffect } from "react";
import "./ShopProducts.css";
import ProductsPagination from "./ProductsPagination";





const ShopProducts = ({products, productsPerPage, sortBy }) => {
  const [currentPage, setCurrentPage] = useState(1);

  //  reset page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [productsPerPage, sortBy]);

  //  price helper
  const getPrice = (price) =>
    Number(price.replace(/[^\d]/g, ""));

  //  sorting
  let sortedProducts = [...products];

  if (sortBy === "low-high") {
    sortedProducts.sort(
      (a, b) => getPrice(a.price) - getPrice(b.price)
    );
  }

  if (sortBy === "high-low") {
    sortedProducts.sort(
      (a, b) => getPrice(b.price) - getPrice(a.price)
    );
  }

  // 📄 pagination
  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;
  const currentProducts = sortedProducts.slice(firstIndex, lastIndex);

  return (
    <section className="products">
      <div className="products-grid">
        {currentProducts.map((item, index) => (
          <div className="product-card" key={index}>
            {item.badge && <span className="badge">{item.badge}</span>}

            <div className="img-box">
              <img src={item.image} alt={item.title} />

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

      <ProductsPagination
        totalProducts={sortedProducts.length}
        productsPerPage={productsPerPage}
        setCurrentPage={setCurrentPage}
      />
    </section>
  );
};

export default ShopProducts;
