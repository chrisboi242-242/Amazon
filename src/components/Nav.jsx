import React from 'react'
import './Nav.css';
const Nav = () => {
  return (
    <div>
      <img src="https://m.media-amazon.com/images/G/01/DiscoTec/2026/Deals/PresidentsDaySale/Homepage/LandingPageBanners/26Deals_PresidentsDay_15601._CB1768427077_.jpg" alt="" />

<div className="feature">
       <h3>Shop deals by category</h3>
</div>
<div className="feature-1">
       <div className="hero-card">
            <div className="card-image">
              <img src="src/assets/Predator RGB Gaming Mouse.jpg" alt="Mouse" />
            </div>
            <p className="card-link">See more</p>
          </div>

           <div className="hero-card">
            <div className="card-image">
              <img src="https://m.media-amazon.com/images/I/51aXvjzcukL._AC_UY218_.jpg" alt="Audio" />
            </div>
            <p className="card-link">Shop now</p>
          </div>

          <div className="hero-card">
            <div className="card-image">
              <img src="src/assets/Modern Television.jpg" alt="TV" />
            </div>
            <p className="card-link">Explore all</p>
          </div>
          </div>
    </div>
  )
}

export default Nav
