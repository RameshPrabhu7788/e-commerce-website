import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export const Header = () => {
  const { isAuthenticated, logout } = useAuth();
  const { cart, wishlist } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-primary via-accent-purple to-secondary shadow-lg animate-slideDown">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-white hover:text-accent-yellow transition-colors transform hover:scale-110 duration-300 drop-shadow-lg">
          🛍️ ShopHub
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden flex flex-col gap-1 transition-transform duration-300 hover:scale-110"
        >
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>

        {/* Navigation Links */}
        <div className={`absolute md:relative top-16 md:top-0 left-0 right-0 md:flex md:items-center md:gap-8 transition-all duration-300 ${isMenuOpen ? 'bg-gradient-to-b from-primary to-secondary flex flex-col gap-4 p-4 md:p-0 animate-slideDown' : 'hidden md:flex'}`}>
          <Link to="/" className="text-white hover:text-accent-yellow transition-all duration-300 font-medium hover:scale-105 drop-shadow">
            Home
          </Link>
          <Link to="/products" className="text-white hover:text-accent-yellow transition-all duration-300 font-medium hover:scale-105 drop-shadow">
            Products
          </Link>

          {isAuthenticated ? (
            <div className="flex flex-col md:flex-row md:items-center md:gap-4">
              <Link to="/cart" className="relative text-white hover:text-accent-yellow transition-all duration-300 font-medium hover:scale-105 drop-shadow">
                <span>Cart</span>
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent-orange text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-bounce font-bold shadow-lg">
                    {cart.length}
                  </span>
                )}
              </Link>
              <Link to="/wishlist" className="relative text-white hover:text-accent-yellow transition-all duration-300 font-medium hover:scale-105 drop-shadow">
                <span>Wishlist</span>
                {wishlist.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent-pink text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-heartBeat font-bold shadow-lg">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-accent-orange text-white rounded-lg hover:bg-accent-rose transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg font-semibold"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row md:items-center md:gap-4">
              <Link to="/login" className="text-white hover:text-accent-yellow transition-all duration-300 font-medium hover:scale-105 drop-shadow">
                Login
              </Link>
              <Link to="/signup" className="px-4 py-2 bg-accent-lime text-dark rounded-lg hover:bg-accent-yellow transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg font-semibold">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};
