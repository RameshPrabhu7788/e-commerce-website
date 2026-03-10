import React from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data/products';

export const Home = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);
  const topRatedProducts = PRODUCTS.sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <div className="min-h-screen bg-light animate-fadeIn">
      {/* Hero Section */}
      <section className="bg-gradient-rainbow text-white py-20 px-4 animate-slideDown">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 animate-slideUp drop-shadow-lg">🎉 Welcome to ShopHub 🎉</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto animate-slideUp" style={{ animationDelay: '0.2s' }}>
            Discover amazing products with great prices and fast delivery
          </p>
          <Link
            to="/products"
            className="inline-block px-8 py-3 bg-white text-primary rounded-lg hover:bg-gray-100 transition-all duration-300 font-semibold text-lg transform hover:scale-110 active:scale-95 animate-slideUp shadow-lg hover:shadow-xl"
            style={{ animationDelay: '0.4s' }}
          >
            Start Shopping
          </Link>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12 animate-slideUp">
            <h2 className="text-4xl font-bold text-dark mb-4 animate-scaleIn">Featured Products</h2>
            <p className="text-gray-600 text-lg animate-fadeInUp">
              Check out our best-selling items this season
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product, index) => (
              <div key={product.id} style={{ animation: `slideUp 0.5s ease-out ${index * 0.1}s both` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="text-center animate-slideUp" style={{ animationDelay: '0.5s' }}>
            <Link
              to="/products"
              className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/80 transition-all duration-300 font-semibold transform hover:scale-110 active:scale-95 shadow-md hover:shadow-lg"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gradient-to-b from-light to-white py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-dark text-center mb-12 animate-scaleIn">Why Shop With Us?</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div 
              className="text-center p-6 rounded-lg bg-gradient-to-br from-accent-orange to-accent-pink hover:shadow-xl transition-all duration-500 animate-slideUp transform hover:scale-105 hover:-translate-y-2 text-white"
              style={{ animation: `slideUp 0.5s ease-out 0s both` }}
            >
              <div className="text-5xl mb-4 animate-bounce" style={{ animationDelay: '0s' }}>🚚</div>
              <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
              <p className="text-white/90">Free shipping on orders over $50</p>
            </div>

            <div 
              className="text-center p-6 rounded-lg bg-gradient-to-br from-accent-green to-accent-cyan hover:shadow-xl transition-all duration-500 animate-slideUp transform hover:scale-105 hover:-translate-y-2 text-white"
              style={{ animation: `slideUp 0.5s ease-out 0.1s both` }}
            >
              <div className="text-5xl mb-4 animate-bounce" style={{ animationDelay: '0.1s' }}>🔒</div>
              <h3 className="text-xl font-bold mb-2">Secure Payment</h3>
              <p className="text-white/90">All transactions are encrypted</p>
            </div>

            <div 
              className="text-center p-6 rounded-lg bg-gradient-to-br from-accent-blue to-accent-purple hover:shadow-xl transition-all duration-500 animate-slideUp transform hover:scale-105 hover:-translate-y-2 text-white"
              style={{ animation: `slideUp 0.5s ease-out 0.2s both` }}
            >
              <div className="text-5xl mb-4 animate-bounce" style={{ animationDelay: '0.2s' }}>↩️</div>
              <h3 className="text-xl font-bold mb-2">Easy Returns</h3>
              <p className="text-white/90">30-day money back guarantee</p>
            </div>

            <div 
              className="text-center p-6 rounded-lg bg-gradient-to-br from-accent-rose to-accent-orange hover:shadow-xl transition-all duration-500 animate-slideUp transform hover:scale-105 hover:-translate-y-2 text-white"
              style={{ animation: `slideUp 0.5s ease-out 0.3s both` }}
            >
              <div className="text-5xl mb-4 animate-spin" style={{ animationDuration: '3s' }}>⭐</div>
              <h3 className="text-xl font-bold mb-2">Best Quality</h3>
              <p className="text-white/90">Premium products guaranteed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Rated Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12 animate-slideUp">
            <h2 className="text-4xl font-bold text-dark mb-4 animate-scaleIn">Top Rated Products</h2>
            <p className="text-gray-600 text-lg animate-fadeInUp">
              Our customers love these products
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topRatedProducts.map((product, index) => (
              <div key={product.id} style={{ animation: `slideUp 0.5s ease-out ${index * 0.1 + 0.5}s both` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-vibrant text-white py-16 px-4 animate-slideUp">
        <div className="container mx-auto max-w-md">
          <h2 className="text-3xl font-bold mb-4 animate-scaleIn">Subscribe to Newsletter</h2>
          <p className="mb-6 animate-fadeInUp">Get exclusive deals and updates delivered to your inbox</p>

          <div className="flex gap-2 animate-slideUp" style={{ animationDelay: '0.3s' }}>
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-lg text-dark focus:outline-none focus:ring-2 focus:ring-white transition-all duration-300 focus:scale-105"
            />
            <button className="px-6 py-2 bg-accent-yellow text-dark rounded-lg hover:bg-accent-lime transition-all duration-300 font-semibold transform hover:scale-110 active:scale-95 shadow-lg">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-12 px-4 animate-fadeIn">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="animate-slideUp" style={{ animationDelay: '0s' }}>
              <h3 className="text-xl font-bold mb-4">ShopHub</h3>
              <p className="text-gray-400">
                Your one-stop shop for quality products
              </p>
            </div>

            <div className="animate-slideUp" style={{ animationDelay: '0.1s' }}>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="text-gray-400 space-y-2">
                <li className="hover:text-white transition-colors transform hover:scale-105 duration-300">
                  <Link to="/products">
                    Products
                  </Link>
                </li>
                <li className="hover:text-white transition-colors transform hover:scale-105 duration-300">
                  <Link to="/cart">
                    Cart
                  </Link>
                </li>
                <li className="hover:text-white transition-colors transform hover:scale-105 duration-300">
                  <Link to="/wishlist">
                    Wishlist
                  </Link>
                </li>
              </ul>
            </div>

            <div className="animate-slideUp" style={{ animationDelay: '0.2s' }}>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="text-gray-400 space-y-2 hover:text-white transition-colors">
                <li>Contact Us</li>
                <li>FAQ</li>
                <li>Returns</li>
              </ul>
            </div>

            <div className="animate-slideUp" style={{ animationDelay: '0.3s' }}>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="text-gray-400 space-y-2 hover:text-white transition-colors">
                <li>Privacy Policy</li>
                <li>Terms & Conditions</li>
                <li>Shipping Info</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-gray-400 animate-fadeIn">
            <p>&copy; 2024 ShopHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
