// import React, { useState } from "react";
// import "./OurSelection.css";
// const items = [
//   {
//     id: 1,
//     name: "Dario",
//     price: "£1,999",
//     image:
//       "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=60",
//   },
//   {
//     id: 2,
//     name: "Ael",
//     price: "£799",
//     image:
//       "https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=400&q=60",
//   },
//   {
//     id: 3,
//     name: "Suzette",
//     price: "£189",
//     image:
//       "https://images.unsplash.com/photo-1525201542601-02febbdf4427?auto=format&fit=crop&w=400&q=60",
//   },
//   {
//     id: 4,
//     name: "Woodnest",
//     price: "£349",
//     image:
//       "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=400&q=60",
//   },
// ];

// const categories = [
//   "New arrivals",
//   "Premium",
//   "Bestseller",
//   "Bathroom",
//   "Home Decor",
// ];

// const OurSelection = () => {
//   const [activeCategory, setActiveCategory] = useState("New arrivals");
//   const [startIndex, setStartIndex] = useState(0);

//   // Show 4 items at a time
//   const visibleItems = items.slice(startIndex, startIndex + 4);

//   const handlePrev = () => {
//     setStartIndex((prev) => (prev - 1 < 0 ? items.length - 4 : prev - 1));
//   };

//   const handleNext = () => {
//     setStartIndex((prev) =>
//       prev + 1 > items.length - 4 ? 0 : prev + 1
//     );
//   };

//   return (
//     <div style={{ maxWidth: 900, margin: "auto", padding: 20 }}>
//       <h2>Our selection</h2>
//       <div style={{ marginBottom: 20, display: "flex", gap: 10 }}>
//         {categories.map((cat) => (
//           <button
//             key={cat}
//             onClick={() => setActiveCategory(cat)}
//             style={{
//               padding: "8px 16px",
//               border: "1px solid #333",
//               backgroundColor: cat === activeCategory ? "#000" : "#fff",
//               color: cat === activeCategory ? "#fff" : "#000",
//               cursor: "pointer",
//               borderRadius: 4,
//             }}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//         <div
//           onClick={handlePrev}
//           style={{
//             backgroundColor: "rgba(0,0,0,0.2)",
//             borderRadius: "50%",
//             width: 30,
//             height: 30,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             cursor: "pointer",
//             userSelect: "none",
//           }}
//         >
//           &lt;
//         </div>

//         <div style={{ display: "flex", gap: 10, flexGrow: 1 }}>
//           {visibleItems.map(({ id, name, price, image }) => (
//             <div
//               key={id}
//               style={{
//                 minWidth: 200,
//                 borderRadius: 8,
//                 overflow: "hidden",
//                 position: "relative",
//                 cursor: "pointer",
//               }}
//             >
//               <img
//                 src={image}
//                 alt={name}
//                 style={{ width: "100%", height: 250, objectFit: "cover" }}
//               />
//               <div
//                 style={{
//                   position: "absolute",
//                   bottom: 10,
//                   left: 10,
//                   right: 10,
//                   color: "white",
//                   fontWeight: "bold",
//                   display: "flex",
//                   justifyContent: "space-between",
//                   backgroundColor: "rgba(0,0,0,0.4)",
//                   padding: 5,
//                   borderRadius: 4,
//                   fontSize: 14,
//                 }}
//               >
//                 <span>{name}</span>
//                 <span>{price}</span>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div
//           onClick={handleNext}
//           style={{
//             backgroundColor: "rgba(0,0,0,0.2)",
//             borderRadius: "50%",
//             width: 30,
//             height: 30,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             cursor: "pointer",
//             userSelect: "none",
//           }}
//         >
//           &gt;
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OurSelection;
import React, { useState } from "react";
import "./OurSelection.css";

const items = [
  {
    id: 1,
    name: "Dario",
    price: "£1,999",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=60",
  },
  {
    id: 2,
    name: "Ael",
    price: "£799",
    image:
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=400&q=60",
  },
  {
    id: 3,
    name: "Suzette",
    price: "£189",
    image:
      "https://images.unsplash.com/photo-1525201542601-02febbdf4427?auto=format&fit=crop&w=400&q=60",
  },
  {
    id: 4,
    name: "Woodnest",
    price: "£349",
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=400&q=60",
  },
];

const categories = [
  "New arrivals",
  "Premium",
  "Bestseller",
  "Bathroom",
  "Home Decor",
];

const OurSelection = () => {
  const [activeCategory, setActiveCategory] = useState("New arrivals");
  const [startIndex, setStartIndex] = useState(0);

  // Show 4 items at a time
  const visibleItems = items.slice(startIndex, startIndex + 4);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 < 0 ? items.length - 4 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      prev + 1 > items.length - 4 ? 0 : prev + 1
    );
  };

  return (
    <div className="our-selection-container">
      <h2 className="our-selection-title">Our selection</h2>
      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`category-button ${cat === activeCategory ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="carousel">
        <div className="nav-button" onClick={handlePrev}>
          &lt;
        </div>

        <div className="items-wrapper">
          {visibleItems.map(({ id, name, price, image }) => (
            <div key={id} className="item-card">
              <img
                src={image}
                alt={name}
                className="item-image"
              />
              <div className="text-overlay">
                <span>{name}</span>
                <span>{price}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="nav-button" onClick={handleNext}>
          &gt;
        </div>
      </div>
    </div>
  );
};

export default OurSelection;
