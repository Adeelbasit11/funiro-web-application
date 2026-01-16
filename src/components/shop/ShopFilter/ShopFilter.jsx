import React from "react";
import "./ShopFilter.css";
import { FiSliders, FiGrid, FiList } from "react-icons/fi";

const ShopFilter = ({
  productsPerPage,
  setProductsPerPage,
  sortBy,
  setSortBy,
  totalProducts,
}) => {


  const handleShowChange = (e) => {
    let value = Number(e.target.value);

    if (value > totalProducts) value = totalProducts;
    if (value < 1) value = 1;

    setProductsPerPage(value);
  };



  return (
    <section className="shop-filter">
      {/* Left */}
      <div className="filter-left">

        <FiSliders />
        <span>Filter</span>

        <FiGrid />
        <FiList />

        <span className="results-text">
          Showing 1–{productsPerPage} of {totalProducts} results
        </span>
      </div>

      {/* Right */}
      <div className="filter-right">
        <div className="show-box">
          <span>Show</span>
          <input
            type="number"
            value={productsPerPage}
            min="1"
            max={totalProducts}   // 🔥 important
            onChange={handleShowChange}
          />
        </div>

        <div className="sort-box">
          <span>Sort by</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>
      </div>
    </section>
  );
};

export default ShopFilter;
