import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

export const Wishlist = () => {
  const { wishlist } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-light py-8 animate-fadeIn">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-dark mb-8">My Wishlist</h1>

          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-2xl text-gray-600 mb-6">Your wishlist is empty</p>
            <p className="text-gray-500 mb-8">
              Add products to your wishlist to save them for later
            </p>
            <Link
              to="/products"
              className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors font-semibold"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light py-8 animate-fadeIn">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-dark mb-8">My Wishlist</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
