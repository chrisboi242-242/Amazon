import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar">
      {/* Top Section */}
      <div className="nav-main">
        <Link to="/" className="nav-logo-link">
          <img 
            className="nav-logo" 
            src="https://pngimg.com/uploads/amazon/amazon_PNG11.png" 
            alt="amazon-logo" 
          />
        </Link>

        <div className="nav-location">
          <span className="nav-line-1">Deliver to</span>
          <div className="nav-location-icon">
            <span className="nav-line-2">Nigeria</span>
          </div>
        </div>

        <div className="nav-search">
          <select className="nav-search-select">
            <option>All</option>
          </select>
          <input type="text" className="nav-search-input" placeholder="Search Amazon" />
          <button className="nav-search-button">
            {/* Using a simple emoji, but you could use an SVG icon */}
            🔍
          </button>
        </div>

        <div className="nav-right">
          <Link to="/account" className="nav-link">
            <span className="nav-line-1">Hello, sign in</span>
            <span className="nav-line-2">Account & Lists</span>
          </Link>
          
          <Link to="/orders" className="nav-link">
            <span className="nav-line-1">Returns</span>
            <span className="nav-line-2">& Orders</span>
          </Link>

          <Link to="/cart" className="nav-cart">
            <span className="cart-count">0</span>
            <div className="cart-icon-text">
               <span className="nav-line-2">Cart</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Bottom Section (The "All" Bar) */}
      <nav className="nav-sub">
        <div className="nav-sub-item bold">
          <span>☰ All</span>
        </div>
        <div className="nav-sub-item">Today's Deals</div>
        <div className="nav-sub-item">Customer Service</div>
        <div className="nav-sub-item">Registry</div>
        <div className="nav-sub-item">Gift Cards</div>
        <div className="nav-sub-item">Sell</div>
      </nav>
    </header>
  );
};

export default Navbar;