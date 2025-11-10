import React, { useState } from "react";
import "./OurWorlds.css";

const categories = [
  "All",
  "Living Room",
  "Dining Room",
  "Bathroom",
  "Bedroom",
  "Garden",
  "Decor",
];

const images = [
  {
    category: "Living Room",
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=60",
    alt: "Living Room",
  },
  {
    category: "Dining Room",
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=60",
    alt: "Dining Room",
  },
  {
    category: "Bathroom",
    src: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=500&q=60",
    alt: "Bathroom",
  },
  {
    category: "Bedroom",
    src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=500&q=60",
    alt: "Bedroom",
  },
  {
    category: "Garden",
    src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=60",
    alt: "Garden",
  },
  {
    category: "Decor",
    src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=500&q=60",
    alt: "Decor",
  },
];

const OurWorlds = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [startIndex, setStartIndex] = useState(0);

  const filteredImages =
    selectedCategory === "All"
      ? images
      : images.filter((img) => img.category === selectedCategory);

  // Show 5 items at a time
  const visibleImages = filteredImages.slice(startIndex, startIndex + 5);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 < 0 ? filteredImages.length - 5 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      prev + 1 > filteredImages.length - 5 ? 0 : prev + 1
    );
  };

  return (
    <div className="ourWorldsContainer">
      <h2>Our worlds</h2>
      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={cat === selectedCategory ? "active" : ""}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="carousel">
        <div className="nav-button" onClick={handlePrev}>
          {'<'}
        </div>
        <div className="items-wrapper">
          {visibleImages.map((img, idx) => (
            <div key={idx} className="imageCard">
              <img src={img.src} alt={img.alt} />
              <span className="imageLabel">{img.category}</span>
            </div>
          ))}
        </div>
        <div className="nav-button" onClick={handleNext}>
          {'>'}
        </div>
      </div>
    </div>
  );
};

export default OurWorlds;
