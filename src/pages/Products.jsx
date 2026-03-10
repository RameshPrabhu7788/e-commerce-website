import React, { useState, useMemo } from 'react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS, CATEGORIES } from '../data/products';

export const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = PRODUCTS.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    // Sort products
    switch (sortBy) {
      case 'price-low':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price-high':
        return filtered.sort((a, b) => b.price - a.price);
      case 'rating':
        return filtered.sort((a, b) => b.rating - a.rating);
      case 'name':
      default:
        return filtered.sort((a, b) => a.name.localeCompare(b.name));
    }
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-light via-accent-yellow/10 to-white py-8 animate-fadeIn">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent-purple bg-clip-text mb-8 animate-slideDown">🛒 Our Products</h1>

        {/* Filters Section */}
        <div className="bg-gradient-to-br from-white to-accent-cyan/5 rounded-lg shadow-lg p-6 mb-8 animate-slideUp border-2 border-accent-cyan/20">
          {/* Search */}
          <div className="mb-6 animate-slideUp" style={{ animationDelay: '0.1s' }}>
            <label className="block text-sm font-medium text-primary mb-2 font-bold">
              🔍 Search Products
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name or description..."
              className="w-full px-4 py-2 border-2 border-accent-cyan rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-pink transition-all duration-300 focus:scale-105 focus:shadow-lg bg-white/80"
            />
          </div>

          {/* Category Filter */}
          <div className="mb-6 animate-slideUp" style={{ animationDelay: '0.2s' }}>
            <label className="block text-sm font-medium text-primary mb-3 font-bold">
              📁 Category
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category, index) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-accent-orange to-accent-pink text-white shadow-lg scale-105'
                      : 'bg-gradient-to-r from-accent-blue/20 to-accent-cyan/20 text-dark hover:from-accent-purple/30 hover:to-accent-pink/30'
                  }`}
                  style={{ animation: `slideUp 0.3s ease-out ${0.25 + index * 0.05}s both` }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div className="animate-slideUp" style={{ animationDelay: '0.3s' }}>
            <label className="block text-sm font-medium text-primary mb-2 font-bold">
              ↕️ Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-2 border-2 border-accent-purple rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-orange transition-all duration-300 focus:scale-105 focus:shadow-lg bg-white/80 font-medium"
            >
              <option value="name">Name (A-Z)</option>
              <option value="price-low">Price (Low to High)</option>
              <option value="price-high">Price (High to Low)</option>
              <option value="rating">Rating (Highest)</option>
            </select>
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-4 text-gray-600 animate-slideUp" style={{ animationDelay: '0.4s' }}>
          <p>Showing {filteredAndSortedProducts.length} product(s)</p>
        </div>

        {/* Products Grid */}
        {filteredAndSortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSortedProducts.map((product, index) => (
              <div key={product.id} style={{ animation: `slideUp 0.5s ease-out ${index * 0.1}s both` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 animate-scaleIn">
            <p className="text-xl text-gray-600">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};
