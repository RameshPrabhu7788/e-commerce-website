import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.id === parseInt(id));
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, addToWishlist, isInWishlist } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center animate-fadeIn">
          <h1 className="text-2xl font-bold text-dark mb-4">Product not found</h1>
          <button
            onClick={() => navigate('/products')}
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="min-h-screen bg-light py-8 animate-fadeIn">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate('/products')}
          className="mb-6 text-primary hover:text-primary/80 transition-all duration-300 font-medium transform hover:scale-110 animate-slideLeft"
        >
          ← Back to Products
        </button>

        <div className="bg-gradient-to-br from-white to-accent-cyan/5 rounded-lg shadow-lg p-6 grid grid-cols-1 lg:grid-cols-2 gap-8 animate-slideUp border-2 border-accent-purple/10">
          {/* Image Slider */}
          <div className="flex flex-col gap-4 animate-slideLeft" style={{ animationDelay: '0.2s' }}>
            <div className="relative w-full bg-gradient-to-b from-accent-blue/10 to-accent-cyan/10 rounded-lg overflow-hidden h-96 animate-scaleIn border-2 border-accent-blue/20">
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />

              {/* Navigation Buttons */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-accent-orange to-accent-pink text-white p-2 rounded-full shadow-lg transition-all duration-300 transform hover:scale-125 active:scale-95 animate-slideUp hover:shadow-xl font-bold"
                  >
                    ←
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-accent-blue to-accent-cyan text-white p-2 rounded-full shadow-lg transition-all duration-300 transform hover:scale-125 active:scale-95 animate-slideUp hover:shadow-xl font-bold"
                  >
                    →
                  </button>
                </>
              )}

              {/* Image Counter */}
              <div className="absolute bottom-2 right-2 bg-gradient-to-r from-accent-orange to-accent-pink text-white px-3 py-1 rounded-full text-sm animate-fadeIn shadow-lg font-bold">
                {currentImageIndex + 1} / {product.images.length}
              </div>
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex gap-2 animate-slideUp" style={{ animationDelay: '0.4s' }}>
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 transform hover:scale-110 active:scale-95 ${
                      index === currentImageIndex
                        ? 'border-accent-orange shadow-lg scale-105 shadow-accent-orange/50'
                        : 'border-accent-cyan/50 hover:border-accent-orange'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between animate-slideRight" style={{ animationDelay: '0.2s' }}>
            <div>
              {/* Category */}
              <span className="text-white font-bold text-sm animate-slideUp bg-gradient-to-r from-accent-purple to-accent-pink px-3 py-1 rounded-full inline-block shadow-md">
                📁 {product.category}
              </span>

              {/* Title */}
              <h1 className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent-purple bg-clip-text mb-4 mt-2 animate-scaleIn">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4 animate-slideUp bg-accent-yellow/20 px-3 py-2 rounded-lg w-fit" style={{ animationDelay: '0.1s' }}>
                <div className="flex text-accent-yellow text-xl ">
                  {'★'.repeat(Math.round(product.rating))}
                  {'☆'.repeat(5 - Math.round(product.rating))}
                </div>
                <span className="text-dark font-bold animate-bounce">({product.rating} stars)</span>
              </div>

              {/* Price */}
              <div className="text-4xl font-bold text-transparent bg-gradient-to-r from-accent-orange to-accent-pink bg-clip-text mb-6 animate-slideUp" style={{ animationDelay: '0.2s' }}>
                💰 ${product.price.toFixed(2)}
              </div>

              {/* Description */}
              <p className="text-gray-700 mb-6 leading-relaxed animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
                {product.description}
              </p>

              {/* Features */}
              <div className="mb-6 animate-slideUp bg-gradient-to-br from-accent-green/10 to-accent-cyan/10 p-4 rounded-lg border-l-4 border-accent-green" style={{ animationDelay: '0.4s' }}>
                <h3 className="font-semibold text-dark mb-3 text-lg">✨ Features:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="transform hover:translate-x-2 transition-transform duration-300 hover:text-accent-green font-medium">✓ High-quality materials</li>
                  <li className="transform hover:translate-x-2 transition-transform duration-300 hover:text-accent-cyan font-medium">✓ Premium design</li>
                  <li className="transform hover:translate-x-2 transition-transform duration-300 hover:text-accent-blue font-medium">✓ Fast delivery</li>
                  <li className="transform hover:translate-x-2 transition-transform duration-300 hover:text-accent-purple font-medium">✓ 30-day money back guarantee</li>
                </ul>
              </div>
            </div>

            {/* Purchase Options */}
            <div className="space-y-4 animate-slideUp" style={{ animationDelay: '0.5s' }}>
              {/* Quantity Selector */}
              <div className="flex items-center gap-4 bg-accent-blue/10 p-4 rounded-lg border-2 border-accent-blue/30">
                <label className="font-bold text-dark text-lg">🔢 Quantity:</label>
                <div className="flex items-center border-2 border-accent-blue rounded-lg bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-accent-blue hover:bg-accent-blue/10 transition-all duration-300 transform hover:scale-110 active:scale-95 font-bold text-lg"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 border-l border-r border-accent-blue font-bold text-lg text-dark">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-accent-blue hover:bg-accent-blue/10 transition-all duration-300 transform hover:scale-110 active:scale-95 font-bold text-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3 bg-gradient-to-r from-accent-orange to-accent-pink text-white rounded-lg hover:from-accent-pink hover:to-accent-rose transition-all duration-300 font-semibold text-lg transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
                >
                  🛒 Add to Cart
                </button>
                <button
                  onClick={() => addToWishlist(product)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl ${
                    inWishlist
                      ? 'bg-gradient-to-r from-accent-rose to-accent-pink text-white hover:from-accent-pink hover:to-accent-orange animate-heartBeat'
                      : 'bg-gradient-to-r from-accent-cyan/30 to-accent-blue/30 text-dark hover:from-accent-cyan hover:to-accent-blue'
                  }`}
                >
                  {inWishlist ? '❤ Saved' : '🤍 Save'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-12 animate-slideUp" style={{ animationDelay: '0.6s' }}>
          <h2 className="text-2xl font-bold text-transparent bg-gradient-to-r from-accent-purple to-accent-pink bg-clip-text mb-6 animate-scaleIn">💡 You might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id)
              .slice(0, 4)
              .map((relatedProduct, index) => (
                <div
                  key={relatedProduct.id}
                  onClick={() => navigate(`/product/${relatedProduct.id}`)}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden animate-scaleIn transform hover:scale-105 active:scale-95"
                  style={{ animationDelay: `${index * 0.1 + 0.7}s` }}
                >
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-48 object-cover hover:scale-125 transition-transform duration-500"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 mb-2 group-hover:text-primary transition-colors">
                      {relatedProduct.name}
                    </h3>
                    <p className="text-primary font-bold">
                      ${relatedProduct.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};
