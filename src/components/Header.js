import React, { useState } from 'react';
import './Header.css';

function Header() {
  const [showMegaMenu, setShowMegaMenu] = useState(false);

  const toggleMegaMenu = () => {
    setShowMegaMenu(!showMegaMenu);
  };

  return (
    <div className="header-wrapper">
      {/* Top black bar with discount */}
      <div className="top-bar">
        10% DISCOUNT FOR REGISTERED USERS
      </div>

      {/* Main header */}
      <header className="header-container">
        {/* Left side logo */}
        <div className="header-left">
          <div className="logo">coconvali</div>
          {/* Navigation */}
          <nav className="main-nav">
            <div className="nav-buttons">
              <button
                className={`btn ${showMegaMenu ? 'btn-black active' : 'btn-black'}`}
                onClick={toggleMegaMenu}
              >
                PRODUCTS
              </button>
              <button className="btn btn-outline">WORKSHOPS</button>
              <button className="btn btn-outline">COMMITMENTS</button>
            </div>
          </nav>
        </div>

        {/* Right side search & icons */}
        <div className="header-right">
          <div className="search-box">
            <span className="icon search-icon">🔍</span>
            <input type="text" placeholder="Search for a product or service..." />
          </div>

          <span className="icon header-icon" title="Locations">📍</span>
          <span className="icon header-icon" title="Notifications">🔔</span>
          <span className="icon header-icon" title="Messages">💬</span>
          <span className="icon header-icon" title="Favorites">❤️</span>
          <span className="icon header-icon" title="Profile">👤</span>
          <div className="cart-icon">
            <span className="icon">🛒</span>
            <span className="cart-count">2</span>
          </div>
        </div>
      </header>

      {/* Mega Menu */}
      <div className={`mega-menu ${showMegaMenu ? 'show' : ''}`}>
        <div className="mega-menu-container">
          <div className="mega-menu-items">
            <div className="mega-menu-item">
              <h3>Living Room</h3>
              <ul>
                <li>TV Stands</li>
                <li>Coffee Tables</li>
                <li>Console Tables</li>
                <li>Bookcases</li>
                <li>Sofas</li>
                <li>Armchairs & Benches</li>
                <li>Side Tables</li>
                <li>Chests of Drawers</li>
                <li>Mirrors</li>
                <li>Decor</li>
                <li>View all</li>
              </ul>
            </div>
            <div className="mega-menu-item">
              <h3>Dining Room</h3>
              <ul>
                <li>Sideboards</li>
                <li>Dining Tables</li>
                <li>Chairs</li>
                <li>Cupboards</li>
                <li>Kitchen Dressers and Cabinets</li>
                <li>Mirrors</li>
                <li>Decor</li>
                <li>View all</li>
              </ul>
            </div>
            <div className="mega-menu-item">
              <h3>Bathroom</h3>
              <ul>
                <li>Bathroom washbasin units</li>
                <li>Compact Vanity units</li>
                <li>Basins</li>
                <li>Cupboards</li>
                <li>Bathroom Cabinet</li>
                <li>Shelves</li>
                <li>Mirrors</li>
                <li>Towel Rails</li>
                <li>Decor</li>
                <li>View all</li>
              </ul>
            </div>
            <div className="mega-menu-item">
              <h3>Bedroom</h3>
              <ul>
                <li>Beds & Headboards</li>
                <li>Bedside Tables</li>
                <li>Chests of Drawers</li>
                <li>Cupboards & Wardrobes</li>
                <li>Console Tables</li>
                <li>Bookcases</li>
                <li>Office Desks</li>
                <li>Kids Bedroom</li>
                <li>Mirrors</li>
                <li>Decor</li>
                <li>View all</li>
              </ul>
            </div>
            <div className="mega-menu-item">
              <h3>Decor</h3>
              <ul>
                <li>Home Decor</li>
                <li>Storage</li>
                <li>Vases & Candle Holders</li>
                <li>Lamps</li>
                <li>Mirrors</li>
                <li>View all</li>
              </ul>
            </div>
            <div className="mega-menu-item">
              <h3>Garden</h3>
              <ul>
                <li>Garden Tables</li>
                <li>Garden Chairs</li>
                <li>Lounge Sets</li>
                <li>Garden Furniture Sets</li>
                <li>Decor</li>
                <li>View all</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
