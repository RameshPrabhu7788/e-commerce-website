import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();
  const total = getTotalPrice();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-light via-accent-blue/5 to-white py-8 animate-fadeIn">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent-purple bg-clip-text mb-8 animate-slideDown">🛒 Shopping Cart</h1>

          <div className="bg-gradient-to-br from-white to-accent-cyan/10 rounded-lg shadow-lg p-12 text-center animate-scaleIn border-2 border-accent-cyan/30">
            <p className="text-2xl text-gray-600 mb-6 font-bold">📪 Your cart is empty</p>
            <p className="text-gray-500 mb-8">
              Start shopping to add items to your cart
            </p>
            <Link
              to="/products"
              className="inline-block px-8 py-3 bg-gradient-to-r from-accent-orange to-accent-pink text-white rounded-lg hover:from-accent-pink hover:to-accent-rose transition-all duration-300 font-semibold transform hover:scale-110 active:scale-95 shadow-lg hover:shadow-xl"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-light via-accent-green/5 to-white py-8 animate-fadeIn">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent-purple bg-clip-text mb-8 animate-slideDown">🛒 Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cart.map((item, index) => (
                <div
                  key={item.id}
                  className="bg-gradient-to-r from-white to-accent-cyan/10 rounded-lg shadow-md p-6 flex gap-4 items-start animate-slideUp hover:shadow-lg transition-shadow duration-300 transform hover:scale-[1.02] border-l-4 border-accent-orange"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Product Image */}
                  <Link to={`/product/${item.id}`} className="flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg hover:scale-125 transition-transform duration-300 border-2 border-accent-blue/50"
                    />
                  </Link>

                  {/* Product Details */}
                  <div className="flex-grow">
                    <Link to={`/product/${item.id}`}>
                      <h3 className="text-xl font-semibold text-dark hover:text-primary transition-colors duration-300">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-accent-purple text-sm mt-1 font-bold bg-accent-purple/10 inline-block px-2 py-1 rounded">{item.category}</p>
                    <p className="text-transparent bg-gradient-to-r from-primary to-accent-orange bg-clip-text font-bold text-lg mt-2">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity Control */}
                  <div className="flex items-center gap-2 bg-accent-blue/10 px-2 py-1 rounded-lg border-2 border-accent-blue/30">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1 bg-accent-blue/20 rounded hover:bg-accent-blue/40 transition-all duration-200 transform hover:scale-110 active:scale-95 text-accent-blue font-bold"
                    >
                      −
                    </button>
                    <span className="px-6 py-1 text-center w-12 font-bold text-dark">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 bg-accent-blue/20 rounded hover:bg-accent-blue/40 transition-all duration-200 transform hover:scale-110 active:scale-95 text-accent-blue font-bold"
                    >
                      +
                    </button>
                  </div>

                  {/* Total */}
                  <div className="text-right">
                    <p className="text-lg font-semibold text-transparent bg-gradient-to-r from-accent-orange to-accent-pink bg-clip-text">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-accent-rose hover:text-accent-pink transition-all duration-300 text-sm mt-2 font-bold transform hover:scale-110 active:scale-95 bg-accent-rose/10 px-2 py-1 rounded"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <Link
              to="/products"
              className="text-primary hover:text-primary/80 transition-colors font-medium mt-6 inline-block transform hover:scale-110 duration-300 animate-slideUp"
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-white to-accent-yellow/10 rounded-lg shadow-lg p-6 sticky top-20 animate-slideUp border-2 border-accent-orange/30" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-2xl font-bold text-transparent bg-gradient-to-r from-accent-orange to-accent-pink bg-clip-text mb-6 animate-scaleIn">💳 Order Summary</h2>

              {/* Subtotal */}
              <div className="flex justify-between mb-4 pb-4 border-b-2 border-accent-blue/30 animate-slideUp" style={{ animationDelay: '0.3s' }}>
                <span className="text-dark font-semibold">Subtotal:</span>
                <span className="font-bold text-dark">${total.toFixed(2)}</span>
              </div>

              {/* Shipping */}
              <div className="flex justify-between mb-4 pb-4 border-b-2 border-accent-green/30 animate-slideUp" style={{ animationDelay: '0.4s' }}>
                <span className="text-dark font-semibold">Shipping:</span>
                <span className="font-bold text-accent-green bg-accent-green/10 px-2 py-1 rounded">Free</span>
              </div>

              {/* Tax */}
              <div className="flex justify-between mb-6 pb-4 border-b-2 border-accent-purple/30 animate-slideUp" style={{ animationDelay: '0.5s' }}>
                <span className="text-dark font-semibold">Tax (10%):</span>
                <span className="font-bold text-dark">
                  ${(total * 0.1).toFixed(2)}
                </span>
              </div>

              {/* Total */}
              <div className="flex justify-between mb-8 animate-slideUp text-xl bg-gradient-to-r from-accent-orange/10 to-accent-pink/10 p-3 rounded-lg border-l-4 border-accent-orange" style={{ animationDelay: '0.6s' }}>
                <span className="font-bold text-dark">Total:</span>
                <span className="text-2xl font-bold text-transparent bg-gradient-to-r from-accent-orange to-accent-pink bg-clip-text animate-bounce">
                  ${(total * 1.1).toFixed(2)}
                </span>
              </div>

              {/* Checkout Button */}
              <Link
                to="/checkout"
                className="w-full py-3 bg-gradient-to-r from-accent-orange to-accent-pink text-white rounded-lg hover:from-accent-pink hover:to-accent-rose transition-all duration-300 font-bold text-center block transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl animate-slideUp"
                style={{ animationDelay: '0.7s' }}
              >
                💰 Proceed to Checkout
              </Link>

              {/* Promo Code */}
              <div className="mt-6 pt-6 border-t-2 border-accent-blue/30 animate-slideUp" style={{ animationDelay: '0.8s' }}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                  <button className="px-4 py-2 bg-light text-gray-700 rounded-lg hover:bg-gray-200 transition-all duration-300 text-sm font-medium transform hover:scale-110 active:scale-95">
                    Apply
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="mt-6 p-4 bg-light rounded-lg text-sm text-gray-600 animate-pulse">
                <p className="font-medium mb-2">✓ Free shipping</p>
                <p>✓ 30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
