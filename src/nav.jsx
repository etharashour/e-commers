import React, { useState } from "react";
import { Link } from "react-router-dom"; // هنستخدمه بس لزر الشوبينج
import "./nav.css";
import Logo from "./Layer_1.svg";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container">
        {/* 🟦 اللوجو */}
        <div className="nav-left">
          <img src={Logo} alt="mud logo" className="logo" />
        </div>

        {/* 🟦 أيقونة المنيو للموبايل */}
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

        {/* 🟦 اللينكات */}
        <div className={`nav-center ${menuOpen ? "open" : ""}`}>
          <ul className="nav-links">
            <li>
              <a href="#shop" onClick={handleLinkClick}>SHOP ALL</a>
            </li>
            <li>
              <a href="#about" onClick={handleLinkClick}>ABOUT</a>
            </li>
            <li>
              <a href="#magazine" onClick={handleLinkClick}>MAGAZINE</a>
            </li>
            <li>
              <a href="#account" onClick={handleLinkClick}>ACCOUNT</a>
            </li>
          </ul>
        </div>

        {/* 🟦 زر الشوبينج يفضل كما هو */}
        <div className="nav-right">
          <Link to="/cart" className="bag-btn">
            BAG 👜 <span>0</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
