import React, { useState } from "react";
import "./Navbar.css";
import {
  FiUser,
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiMenu,
  FiX,
} from "react-icons/fi";

import { NavLink } from "react-router-dom";


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo">
        {/* <span className="logo-icon">▲</span> */}
        <img className="logo" src="/logo.png" alt="Furniro Logo" />
        <span className="logo-text">Furniro</span>
      </div>

      {/* Menu */}
      {/* Menu with Routing */}
      <ul className={`navbar-menu ${menuOpen ? "active" : ""}`}>
        <li>
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/shop" className="nav-link">
            Shop
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className="nav-link">
            Contact
          </NavLink>
        </li>
      </ul>


      {/* Icons */}
      <div className="navbar-icons">
        {/* <FiUser /> */}
        <img className="user" src="/user.png" alt="User" />

        <FiSearch />
        <FiHeart />

        <FiShoppingCart />

      </div>

      {/* Mobile Menu Icon */}
      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FiX /> : <FiMenu />}
      </div>
    </nav>
  );
};

export default Navbar;
