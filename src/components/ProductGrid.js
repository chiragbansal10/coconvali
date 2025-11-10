import React from 'react';
import { Link } from 'react-router-dom';
import { products as sampleProducts } from '../data/mockData';

// Product grid inspired by the target site's product listing/carousel.
// Uses Tailwind CSS classes. If Tailwind isn't configured, replace classes
// with your project's CSS.

const formatPrice = (p) => {
  if (p == null) return '';
  // If price is numeric, format with currency
  if (typeof p === 'number') return `£${p.toLocaleString()}`;
  return p;
};

const ProductCard = ({ product }) => {
  const imageSrc = product.image || '/assets/placeholder.png';
  return (
    <div className="bg-white rounded-md shadow-sm overflow-hidden flex flex-col">
      <Link to={`/product/${product.id}`} className="block">
        <div className="w-full h-56 bg-gray-100 flex items-center justify-center overflow-hidden">
          <img
            src={imageSrc}
            alt={product.name || 'Product'}
            className="w-full h-full object-cover transition-transform duration-200 hover:scale-105"
          />
        </div>
      </Link>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2">{product.name}</h3>
        <div className="mt-auto flex items-center justify-between gap-3">
          <div className="text-lg font-semibold text-gray-900">{formatPrice(product.price)}</div>
          <button className="bg-black text-white text-sm px-3 py-2 rounded hover:bg-gray-800">Add to cart</button>
        </div>
      </div>
    </div>
  );
};

const ProductGrid = ({ products = sampleProducts, columns = 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4' }) => {
  if (!Array.isArray(products)) return <p className="p-4">No products available.</p>;

  const validProducts = products.filter((p) => p && p.id);
  if (validProducts.length === 0) return <p className="p-4">No products to display.</p>;

  return (
    <section className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 py-8">
      <div className={`grid gap-6 ${columns}`}>
        {validProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;