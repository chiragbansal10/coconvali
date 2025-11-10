import React from 'react';
import { Link } from 'react-router-dom';
import { newsItems as sampleNews } from '../data/mockData';

// News / Editorial section inspired by https://gobusinessserver.in/cocanvali_NEW/
// Renders a grid of news cards with image, title, description and CTA.
// Uses Tailwind utility classes — replace or install Tailwind if needed.

const NewsCard = ({ item }) => {
  const image = item.image || '/assets/news-placeholder.jpg';
  return (
    <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <Link to={`/news/${item.id}`} className="block">
        <div className="w-full h-48 bg-gray-100 overflow-hidden">
          <img
            src={image}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover transform transition-transform duration-200 hover:scale-105"
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
          <p className="text-sm text-gray-600 mb-4 line-clamp-3">{item.description}</p>
          <div>
            <span className="inline-block text-sm font-medium text-blue-600">Discover →</span>
          </div>
        </div>
      </Link>
    </article>
  );
};

const NewsSection = ({ items = sampleNews, title = 'Right now', subtitle = 'Discover our latest news' }) => {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <section className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 py-10">
      <header className="mb-6">
        <div className="flex items-baseline justify-between">
          <div>
            <h2 className="text-sm font-medium uppercase text-gray-500">{title}</h2>
            <p className="text-2xl md:text-3xl font-bold text-gray-900">{subtitle}</p>
          </div>
          <div className="hidden sm:block">
            <Link to="/news" className="text-sm text-gray-600 hover:text-gray-800">View all</Link>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default NewsSection;