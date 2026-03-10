import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const ProductCard = ({ product }) => {
  const { addToCart, addToWishlist, isInWishlist } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleAddToWishlist = () => {
    addToWishlist(product);
  };

  const inWishlist = isInWishlist(product.id);

  // Colorful gradient backgrounds based on category
  const categoryGradients = {
    'Electronics': 'from-accent-blue to-accent-indigo',
    'Fashion': 'from-accent-pink to-accent-purple',
    'Home': 'from-accent-orange to-accent-yellow',
    'Sports': 'from-accent-green to-accent-cyan',
    'Books': 'from-accent-purple to-accent-blue',
    'Toys': 'from-accent-pink to-accent-orange',
  };

  const gradient = categoryGradients[product.category] || 'from-accent-blue to-accent-cyan';

  return (
    <Link to={`/product/${product.id}`}>
      <div className={`bg-gradient-to-br ${gradient} rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:scale-105 group animate-scaleIn`}>
        {/* Image Container */}
        <div className="relative w-full h-48 bg-white/80 overflow-hidden group">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
          <button
            onClick={(e) => {
              e.preventDefault();
              handleAddToWishlist();
            }}
            className={`absolute top-2 right-2 p-2 rounded-full transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-lg ${
              inWishlist
                ? 'bg-accent-rose text-white animate-heartBeat'
                : 'bg-white text-gray-600 hover:bg-accent-rose hover:text-white animate-fadeIn'
            }`}
          >
            ❤
          </button>
          {/* Sale Badge */}
          <div className="absolute top-2 left-2 bg-accent-orange text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg animate-bounce">
            Hot
          </div>
        </div>

        {/* Content */}
        <div className="p-4 bg-white">
          <h3 className="font-semibold text-dark text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3 group-hover:scale-105 transition-transform duration-300">
            <div className="flex text-accent-yellow">
              {'★'.repeat(Math.round(product.rating))}
              {'☆'.repeat(5 - Math.round(product.rating))}
            </div>
            <span className="text-sm text-gray-600 bg-accent-cyan/20 px-2 py-1 rounded-full font-semibold">({product.rating})</span>
          </div>

          {/* Category */}
          <p className="text-sm text-white bg-gradient-to-r from-accent-purple to-accent-pink mb-3 font-semibold px-2 py-1 rounded inline-block">{product.category}</p>

          {/* Price */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent-orange bg-clip-text text-transparent animate-fadeIn">${product.price.toFixed(2)}</span>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="w-full py-2 bg-gradient-to-r from-accent-orange to-accent-pink text-white rounded-lg hover:from-accent-pink hover:to-accent-rose transition-all duration-300 font-medium transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
};
