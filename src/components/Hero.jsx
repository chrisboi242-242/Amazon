import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-container">
        

        {/* THE FLOATING CARDS */}
        <div className="feature">
       <h3>Today's featured deals</h3>
</div>
        <div className="hero-row">
          
          <div className="hero-card">
            <h3>Gaming Accessories</h3>
            <div className="card-image">
              <img src="src/assets/Predator RGB Gaming Mouse.jpg" alt="Mouse" />
            </div>
            <p className="card-link">See more</p>
          </div>

          <div className="hero-card">
            <h3>Refresh your space</h3>
            <div className="card-image">
              <img src="https://m.media-amazon.com/images/I/51aXvjzcukL._AC_UY218_.jpg" alt="Audio" />
            </div>
            <p className="card-link">Shop now</p>
          </div>

          <div className="hero-card">
            <h3>Deals on TVs</h3>
            <div className="card-image">
              <img src="src/assets/Modern Television.jpg" alt="TV" />
            </div>
            <p className="card-link">Explore all</p>
          </div>

          {/* <div className="hero-card sign-in-card">
            <h3>Sign in for the best experience</h3>
            <button className="hero-btn">Sign in securely</button>
          </div> */}

        </div>
      </div>
    </div>
  );
};

export default Hero;