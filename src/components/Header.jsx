import React from 'react';
import { FaLeaf, FaBars } from 'react-icons/fa';

const Header = () => {
  return (
    <header>
      <div className="container">
        <nav className="navbar">
          <a href="#" className="logo">
            <FaLeaf className="logo-icon" />
            <span>FreshTrack</span>
          </a>
          <div className="nav-links">
            <a href="#">Home</a>
            <a href="#features">Features</a>
            <a href="#inventory">Inventory</a>
            <a href="#alerts">Alerts</a>
          </div>
          <div className="user-profile">
            <span>Hi, User</span>
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User Profile" />
          </div>
          <button className="mobile-menu-btn">
            <FaBars />
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;