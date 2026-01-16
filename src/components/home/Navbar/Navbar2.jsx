import React from "react";
import "./Navbar.css";

const Navbar2 = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div className="navbar-logo">
          <img src="/logo.svg" alt="Furniro Logo" />
          <span>Furniro</span>
        </div>

        {/* Menu */}
        <nav className="navbar-menu">
          <a href="#">Home</a>
          <a href="#">Shop</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>

        {/* Icons */}
        <div className="navbar-icons">
          <img src="/user.svg" alt="User" />
          <img src="/search.svg" alt="Search" />
          <img src="/wishlist.svg" alt="Wishlist" />
          <img src="/cart.svg" alt="Cart" />
        </div>

      </div>
    </header>
  );
};

export default Navbar2;
