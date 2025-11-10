
// import React, { useState } from 'react';
// import { products } from '../data/mockData';
// import ProductGrid from './ProductGrid';
// import OurWorlds from './OurWorlds'; // Assuming OurWorlds is in a separate file

// function Main() {
//   const [selectedCategory, setSelectedCategory] = useState(null);

//   const categories = ['All', 'Living Room', 'Dining Room', 'Bathroom', 'Bedroom', 'Garden', 'Decor'];

//   const filteredProducts = selectedCategory === 'All' || !selectedCategory
//     ? products
//     : products.filter(product => product.category === selectedCategory);

//   const closeModal = () => setSelectedCategory(null);

//   return (
//     <main>
//       <section className="hero">
//         <h1>An elegant signature</h1>
//         <p>-15% off bathroom furniture* with code BATH125</p>
//         <p>CELEBRATE. SHARE. CONNECT.</p>
//         <p>Our worlds</p>
//       </section>
//       <OurWorlds />
//       {selectedCategory && (
//         <div style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0, 0, 0, 0.5)',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           zIndex: 1000
//         }}>
//           <div style={{
//             backgroundColor: 'white',
//             padding: '20px',
//             borderRadius: '8px',
//             maxWidth: '90%',
//             maxHeight: '90%',
//             overflow: 'auto',
//             position: 'relative'
//           }}>
//             <button onClick={closeModal} style={{
//               position: 'absolute',
//               top: '10px',
//               right: '10px',
//               background: 'none',
//               border: 'none',
//               fontSize: '20px',
//               cursor: 'pointer'
//             }}>×</button>
//             <h3>{selectedCategory} Products</h3>
//             <ProductGrid products={filteredProducts} />
//           </div>
//         </div>
//       )}
//       <section className="selection">
//         <h2>Our selection</h2>
//         <ul>
//           <li>New arrivals</li>
//           <li>Premium</li>
//           <li>Bestseller</li>
//           <li>Bathroom</li>
//           <li>Home Decor</li>
//         </ul>
//       </section>
//       <section className="news">
//         <h2>Right now</h2>
//         <p>Discover our latest news</p>
//         <article>
//           <h3>Get ready for the holidays</h3>
//           <p>Get ready to host this holiday season and make room for everyone. Discover our extendable tables.</p>
//           <button>Discover</button>
//         </article>
//         <article>
//           <h3>Home for Christmas</h3>
//           <p>Discover our selection of furniture, designed to welcome both small gatherings and big celebrations, and delivered before Christmas.</p>
//           <button>Discover</button>
//         </article>
//         <article>
//           <h3>New arrivals</h3>
//           <p>The Jade collection expands! Discover its singular design now in the bathroom universe.</p>
//           <button>Discover</button>
//         </article>
//         <article>
//           <h3>Coconvali x Le Pavé</h3>
//           <p>Together, we created a limited-edition SoftSurface™, an innovative material made entirely from solid plastic waste, bathroom countertop, specially designed to fit perfectly onto our solid wood furniture.</p>
//           <button>Discover</button>
//         </article>
//         <article>
//           <h3>Coconvali Gift Card</h3>
//           <p>Exceptional gifts</p>
//           <button>Discover</button>
//         </article>
//         <article>
//           <h3>The brand</h3>
//           <p>Learn more about tikamoon</p>
//           <p>Excellent product, high quality, very well packaged, 10/10 would buy from Coconvali again</p>
//           <button>Discover</button>
//         </article>
//       </section>
//       <section className="searched">
//         <h2>Our most searched products:</h2>
//         <ul>
//           <li>TV units</li>
//           <li>Coffee tables</li>
//           <li>Sideboards</li>
//           <li>Beds</li>
//           <li>Bathroom furniture</li>
//           <li>New arrivals</li>
//           <li>Our decor selection</li>
//         </ul>
//       </section>
//       <section className="features">
//         <ul>
//           <li>5 year Warranty</li>
//           <li>Pay in 3 instalments at no extra cost</li>
//           <li>Free returns within 60 days</li>
//           <li>Delivery to your room of choice</li>
//         </ul>
//       </section>
//       <section className="partners">
//         <h2>Our sustainable development partners</h2>
//       </section>
//       <section className="newsletter">
//         <h2>Subscribe to our newsletter</h2>
//         <p>Enjoy £20 off* your first order when you spend £200 or more and receive our offers and news.</p>
//       </section>
//     </main>
//   );
// }

// export default Main;
import React, { useState } from 'react';
import { products } from '../data/mockData';
import ProductGrid from './ProductGrid';
import OurWorlds from './OurWorlds'; // Assuming OurWorlds is in a separate file
import OurSelection from './OurSelection'; // Import the OurSelection component
import RightNowGallery from './RightNowGallery';
import Furniture from './Furniture';
import BrandComponent from './BrandComponent';
import Searchproduct from './Searchproduct';
function Main() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = ['All', 'Living Room', 'Dining Room', 'Bathroom', 'Bedroom', 'Garden', 'Decor'];

  const filteredProducts = selectedCategory === 'All' || !selectedCategory
    ? products
    : products.filter(product => product.category === selectedCategory);

  const closeModal = () => setSelectedCategory(null);

  return (
    <main>
      <section className="hero">
        <h1>An elegant signature</h1>
        <p>-15% off bathroom furniture* with code BATH125</p>
        <p>CELEBRATE. SHARE. CONNECT.</p>
        <p>Our worlds</p>
      </section>
      <OurWorlds />
      {selectedCategory && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            maxWidth: '90%',
            maxHeight: '90%',
            overflow: 'auto',
            position: 'relative'
          }}>
            <button onClick={closeModal} style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: 'none',
              border: 'none',
              fontSize: '20px',
              cursor: 'pointer'
            }}>×</button>
            <h3>{selectedCategory} Products</h3>
            <ProductGrid products={filteredProducts} />
          </div>
        </div>
      )}
      <OurSelection /> {/* Replace the old selection section with OurSelection component */}
      {/* <section className="news">
        <h2>Right now</h2>
        <p>Discover our latest news</p>
        <article>
          <h3>Get ready for the holidays</h3>
          <p>Get ready to host this holiday season and make room for everyone. Discover our extendable tables.</p>
          <button>Discover</button>
        </article>
        <article>
          <h3>Home for Christmas</h3>
          <p>Discover our selection of furniture, designed to welcome both small gatherings and big celebrations, and delivered before Christmas.</p>
          <button>Discover</button>
        </article>
        <article>
          <h3>New arrivals</h3>
          <p>The Jade collection expands! Discover its singular design now in the bathroom universe.</p>
          <button>Discover</button>
        </article>
        <article>
          <h3>Coconvali x Le Pavé</h3>
          <p>Together, we created a limited-edition SoftSurface™, an innovative material made entirely from solid plastic waste, bathroom countertop, specially designed to fit perfectly onto our solid wood furniture.</p>
          <button>Discover</button>
        </article>
        <article>
          <h3>Coconvali Gift Card</h3>
          <p>Exceptional gifts</p>
          <button>Discover</button>
        </article>
        <article>
          <h3>The brand</h3>
          <p>Learn more about tikamoon</p>
          <p>Excellent product, high quality, very well packaged, 10/10 would buy from Coconvali again</p>
          <button>Discover</button>
        </article>
      </section> */}
      <RightNowGallery />
      <Furniture/>
      <BrandComponent/>
      {/* <section className="searched">
        <h2>Our most searched products:</h2>
        <ul>
          <li>TV units</li>
          <li>Coffee tables</li>
          <li>Sideboards</li>
          <li>Beds</li>
          <li>Bathroom furniture</li>
          <li>New arrivals</li>
          <li>Our decor selection</li>
        </ul>
      </section> */}
      <Searchproduct/>
      {/* <section className="features">
        <ul>
          <li>5 year Warranty</li>
          <li>Pay in 3 instalments at no extra cost</li>
          <li>Free returns within 60 days</li>
          <li>Delivery to your room of choice</li>
        </ul>
      </section> */}
      {/* <section className="partners">
        <h2>Our sustainable development partners</h2>
      </section> */}
      {/* <section className="newsletter">
        <h2>Subscribe to our newsletter</h2>
        <p>Enjoy £20 off* your first order when you spend £200 or more and receive our offers and news.</p>
      
      </section> */}
    </main>
  );
}

export default Main;


