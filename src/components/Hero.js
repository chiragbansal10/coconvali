import React from 'react';
import { Link } from 'react-router-dom';

// Hero component inspired by https://gobusinessserver.in/cocanvali_NEW/
// Uses Tailwind utility classes. If Tailwind isn't setup in the project,
// either install/configure Tailwind or adjust the classes to your CSS.
const Hero = () => {
  const heroImage = 'https://gobusinessserver.in/cocanvali_NEW/image/blog002.avif';

  return (
    <section className="w-full">
      {/* Large hero banner */}
      <div
        className="relative bg-cover bg-center h-[520px] md:h-[640px] flex items-center"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.15)), url(${heroImage})` }}
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 w-full">
          <div className="text-white md:w-1/2 lg:w-2/5">
            <h2 className="text-sm font-medium uppercase tracking-wide mb-2">Right now</h2>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">Get Ready For The Holidays</h1>
            <p className="text-sm md:text-base text-white/90 mb-6">
              Get ready to host this holiday season and make room for everyone. Discover our extendable tables.
            </p>
            <div className="flex gap-3">
              <Link to="/shop" className="inline-block bg-black bg-opacity-80 hover:bg-opacity-100 text-white px-4 py-2 rounded text-sm font-medium">Discover</Link>
              <Link to="/collections/new" className="inline-block bg-white text-black px-4 py-2 rounded text-sm font-medium">Shop Now</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Small promo tiles beneath hero (Right now / editorial) */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <article className="bg-white rounded shadow p-4 flex gap-4 items-center">
            <img src="https://gobusinessserver.in/cocanvali_NEW/image/blog003.avif" alt="Home for Christmas" className="w-20 h-20 object-cover rounded" />
            <div>
              <h3 className="text-sm font-semibold">Home For Christmas</h3>
              <p className="text-xs text-gray-600">Discover our selection of furniture designed to welcome both small gatherings and big celebrations.</p>
            </div>
          </article>

          <article className="bg-white rounded shadow p-4 flex gap-4 items-center">
            <img src="https://gobusinessserver.in/cocanvali_NEW/image/blog004.avif" alt="New Arrivals" className="w-20 h-20 object-cover rounded" />
            <div>
              <h3 className="text-sm font-semibold">New Arrivals</h3>
              <p className="text-xs text-gray-600">The Jade collection expands — discover its singular design now in the bathroom universe.</p>
            </div>
          </article>

          <article className="bg-white rounded shadow p-4 flex gap-4 items-center">
            <img src="https://gobusinessserver.in/cocanvali_NEW/image/blog005.avif" alt="Coconvali X Le Pavé" className="w-20 h-20 object-cover rounded" />
            <div>
              <h3 className="text-sm font-semibold">Coconvali X Le Pavé</h3>
              <p className="text-xs text-gray-600">A limited-edition SoftSurface™ made entirely from solid plastic waste — discover the collaboration.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Hero;