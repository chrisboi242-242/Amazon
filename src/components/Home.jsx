import React from 'react';
import './Home.css';
import Hero from './Hero';

const Home = () => {
  // Products from the image you uploaded
  const products = [
    { id: 1, title: "Aquasonic Black Series Ultra Whitening Toothbrush", price: 29.95, list: 49.95, image: "src/assets/AquaSonic Toothbrush.jpg" },
    { id: 2, title: "Powermax 24-Count AA Batteries, Ultra Long Lasting", price: 6.79, list: 7.99, image: "src/assets/Powermax.jpg" },
    { id: 3, title: "Nutricost Vitamin C with Rose HIPS 1025mg", price: 14.30, list: 17.95, image: "src/assets/Vitamin C.jpg" },
    { id: 4, title: "Traditional Medicinals Tea, Organic Immune Zoom", price: 27.10, list: 31.72, image: "src/assets/Amazon_com _ Traditional Medicinals Tea.jpg" },
    { id: 5, title: "Acer Nitro 5 Gaming Laptop, 15.6\" Full HD IPS Display", price: 699.99, list: 899.99, image: "src/assets/acer Nitro 5 AN515-57 Gaming &amp.jpg" },
    { id: 6, title: "Samsung 65-Inch Class QLED Q80B Series Smart TV", price: 1497.99, list: 1997.99, image: "src/assets/Samsung _ _ 65” Class Q6F Series.jpg" },
    { id: 7, title: "Apple AirPods Pro (2nd Generation)", price: 249.00, list: 249.00, image: "src/assets/AirPods Pro (2nd generation).jpg" },
    { id: 8, title: "Sony WH-1000XM4 Wireless Industry Leading Noise Canceling Overhead Headphones", price: 348.00, list: 348.00, image: "src/assets/Sony WH-1000XM4 – The Most Popular Noise.jpg" },
    { id: 9, title: "Instant Pot Duo 7-in-1 Electric Pressure Cooker", price: 89.00, list: 89.00, image: "src/assets/Best Instant Pot Duo 7 in 1 Electric Pressure Cooker.jpg" },
    { id: 10, title: "Fitbit Charge 5 Advanced Fitness Tracker", price: 149.95, list: 149.95, image: "src/assets/Fitbit Wearables.jpg" },
    { id: 11, title: "Kindle Paperwhite Now Waterproof with 2x the Storage", price: 139.99, list: 139.99, image: "src/assets/Kindle Paperwhite.jpg" },
    { id: 12, title: "GoPro HERO10 Black - Waterproof Action Camera", price: 399.99, list: 399.99, image: "src/assets/Experience adventure.jpg" },
    { id: 13, title: "Dyson V11 Torque Drive Cordless Vacuum Cleaner", price: 599.99, list: 599.99, image: "src/assets/Best Instant Pot Duo 7 in 1 Electric Pressure Cooker.jpg" },
    { id: 14, title: "Ninja Foodi 9-in-1 Pressure Cooker and Air Fryer", price: 199.99, list: 199.99, image: "src/assets/8QT Ninja Foodi 9-in-1 Pressure Cooker, Broil, Dehydrate, Slow Cook, Air Fryer.jpg" },
    { id: 15, title: "Roku Streaming Stick+ | HD/4K/HDR Streaming Device", price: 49.99, list: 49.99, image: "src/assets/Roku Ultra LT 4K_HDR_HD Streaming Player with Enhanced Voice Remote, Ethernet, MicroSD with P___.jpg" },    
  ];

  return (
    <div className="home-page">
      <Hero />

      {/* THE STICKY SUB-NAV (PILL BAR) */}
      <div className="sticky-nav">
        <div className="pill-container">
          <span className="pill">TV & Accessories</span>
          <span className="pill">Lawn & Garden</span>
          <span className="pill">Bed & Bath</span>
          <span className="pill">Lightning Deals</span>
          <span className="pill">Lightning Deals</span>
          <span className="pill">Lightning Deals</span>
          <span className="pill">Lightning Deals</span>
          <span className="pill">Lightning Deals</span>
          <span className="pill">Lightning Deals</span>
          
        </div>
        <div className="sort-box">
          <select className="amazon-select">
            <option>Sort by: Featured</option>
          </select>
        </div>
      </div>

      <div className="home-main-layout">
        {/* THE STICKY SIDEBAR */}
        <aside className="sticky-sidebar">
          <div className="sidebar-group">
            <h4>Department</h4>
            <label><input type="radio" name="dept" defaultChecked /> All</label>
            <label><input type="radio" name="dept" /> Electronics</label>
            <label><input type="radio" name="dept" /> Appliances</label>
            <p className="see-more">+ See more</p>
          </div>
          <div className="sidebar-group">
            <h4>Brands</h4>
            <label><input type="checkbox" /> medicube</label>
            <label><input type="checkbox" /> acer</label>
          </div>
        </aside>

        {/* THE RESULTS GRID */}
        <section className="results-grid">
          {products.map((item) => (
            <div key={item.id} className="product-result-card">
              <div className="badge">40% off</div>
              <div className="product-img-box">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="product-info">
                <div className="price-row">
                    <span className="current-price">${item.price}</span>
                    <span className="list-price">List: ${item.list}</span>
                </div>
                <h3 className="product-title">{item.title}</h3>
                <p className="shop-link">Shop deals</p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default Home;