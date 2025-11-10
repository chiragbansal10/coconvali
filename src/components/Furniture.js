import React, { useState } from 'react';
import './Furniture.css';

// Icons (using simple Unicode / Emoji for demonstration; you can replace with SVG or icon libraries)
const icons = {
  furniture: "🛋️",
  solidWood: "🪵",
  craftsmanship: "🪚",
  warranty: "🏅",
  designed: "🍃",
  arrowRight: "›"
};

const features = [
  { icon: icons.furniture, text: 'Assembled Furniture' },
  { icon: icons.solidWood, text: 'Solid wood Furniture' },
  { icon: icons.craftsmanship, text: 'Traditional Craftmanship' },
  { icon: icons.warranty, text: '5 year Warranty' },
  { icon: icons.designed, text: 'Designed to last' }
];

const images = [
  'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1505692952047-f2b6f3d9ffa1?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1509228627152-3b9c39c48f45?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1468071174046-657d9d351a40?auto=format&fit=crop&w=600&q=80'
];

function Furniture() {
  const [startIndex, setStartIndex] = useState(0);

  // Show 5 items at a time
  const visibleImages = images.slice(startIndex, startIndex + 5);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 < 0 ? images.length - 5 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      prev + 1 > images.length - 5 ? 0 : prev + 1
    );
  };

  return (
    <div className="App">
      {/* Top feature icons and text */}
      <div className="features">
        {features.map(({ icon, text }, index) => (
          <div key={index} className="feature-item">
            <span className="feature-icon">{icon}</span>
            <span className="feature-text">{text}</span>
          </div>
        ))}
      </div>

      {/* Image gallery */}
      <div className="carousel">
        <div className="nav-button" onClick={handlePrev}>
          {'<'}
        </div>
        <div className="items-wrapper">
          {visibleImages.map((imgSrc, index) => (
            <div key={index} className="gallery-item">
              <img src={imgSrc} alt={`Gallery ${index + 1}`} />
            </div>
          ))}
        </div>
        <div className="nav-button" onClick={handleNext}>
          {'>'}
        </div>
      </div>
    </div>
  );
}

export default Furniture;
