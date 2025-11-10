import React from 'react';
import './Searchproduct.css';

const products = [
  "TV units",
  "Coffee tables",
  "Sideboards",
  "Beds",
  "Bathroom furniture",
  "New arrivals",
  "Our decor selection",
];

const features = [
  {
    icon: "🏅",
    text: "5 year Warranty",
  },
  {
    icon: "💳",
    text: "Pay in 3 instalments at no extra cost",
  },
  {
    icon: "🔄",
    text: "Free returns within 60 days",
  },
  {
    icon: "📦",
    text: "Delivery to your room of choice",
  },
];

const partners = [
  "https://assets.tikamoon.com/static/img/wwf.png",
  "https://assets.tikamoon.com/static/img/logo_pacteclimatique.png",
  "https://assets.tikamoon.com/static/img/fsc.png",
  "https://assets.tikamoon.com/static/img/onepercent.png",
  "https://assets.tikamoon.com/static/img/neutral.png",
];

function Searchproduct() {
  return (
    <div className="container">
      <div className="review-section">
        <h4 className='excellent'>Excellent product, high quality, very well packaged,
       <br/> 10/10 would buy from Coconvali again</h4>
        <div className="rating">
          <span>6623 customers have rated tikamoon</span>
          <div className="stars">
            <span>★★★★★</span> <span className="score">4,6/5</span>
          </div>
          <a href="#reviews" className="view-reviews">View all reviews</a>
        </div>
      </div>

      <h2 className="title">Our most searched products:</h2>
      <div className="product-buttons">
        {products.map((product, idx) => (
          <button key={idx} className="product-btn">{product}</button>
        ))}
      </div>

      <div className="features">
        {features.map((feature, idx) => (
          <div key={idx} className="feature">
            <span className="feature-icon">{feature.icon}</span>
            <span className="feature-text">{feature.text}</span>
            {idx !== features.length - 1 && <div className="divider"></div>}
          </div>
        ))}
      </div>

      <div className="partners-section">
        <small>Our sustainable development partners</small>
        <div className="partners">
          {partners.map((partner, idx) => (
            <img key={idx} src={partner} alt="partner logo" className="partner-logo"/>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Searchproduct;
