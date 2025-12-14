import React, { useState } from 'react';
import { FaBed, FaFilter, FaSort, FaTruck, FaShieldAlt, FaStar } from 'react-icons/fa';
import ProductCard from './Coponent/Productcard';

const Bedroom = () => {
  const [sortBy, setSortBy] = useState('featured');
  
  const bedroomProducts = [
    {
      id: 1,
      name: 'King Size Storage Bed',
      category: 'Bedroom',
      price: 899,
      originalPrice: 1299,
      discount: 31,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
      rating: 4.5,
      reviews: 128,
      freeShipping: true,
      brand: 'Sleep Comfort',
      style: 'Modern',
      color: 'Gray'
    },
    {
      id: 2,
      name: 'Dresser with Mirror',
      category: 'Bedroom',
      price: 599,
      image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',
      rating: 4.2,
      reviews: 89,
      freeShipping: true,
      brand: 'Bedroom Essentials',
      style: 'Traditional',
      color: 'White'
    },
    {
      id: 3,
      name: 'Nightstand with USB Ports',
      category: 'Bedroom',
      price: 199,
      originalPrice: 299,
      discount: 33,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
      rating: 4.7,
      reviews: 204,
      freeShipping: true,
      brand: 'Tech Bedroom',
      style: 'Contemporary',
      color: 'Black'
    },
    {
      id: 4,
      name: 'Wardrobe with Sliding Doors',
      category: 'Bedroom',
      price: 799,
      image: 'https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?w=800&q=80',
      rating: 4.3,
      reviews: 156,
      freeShipping: false,
      shipping: 129,
      brand: 'Storage Solutions',
      style: 'Modern',
      color: 'Walnut'
    },
    {
      id: 5,
      name: 'Vanity Table with Stool',
      category: 'Bedroom',
      price: 349,
      originalPrice: 499,
      discount: 30,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80',
      rating: 4.4,
      reviews: 93,
      freeShipping: true,
      brand: 'Beauty Space',
      style: 'Glam',
      color: 'White'
    },
    {
      id: 6,
      name: 'Queen Size Platform Bed',
      category: 'Bedroom',
      price: 699,
      image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&q=80',
      rating: 4.6,
      reviews: 156,
      freeShipping: true,
      brand: 'Minimalist Sleep',
      style: 'Scandinavian',
      color: 'Oak'
    },
    {
      id: 7,
      name: 'Chest of Drawers',
      category: 'Bedroom',
      price: 459,
      originalPrice: 659,
      discount: 30,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80',
      rating: 4.1,
      reviews: 78,
      freeShipping: true,
      brand: 'Organized Living',
      style: 'Rustic',
      color: 'Brown'
    },
    {
      id: 8,
      name: 'Full Size Canopy Bed',
      category: 'Bedroom',
      price: 1199,
      image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&q=80',
      rating: 4.8,
      reviews: 312,
      freeShipping: true,
      brand: 'Luxury Sleep',
      style: 'Romantic',
      color: 'White'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 flex items-center">
            <FaBed className="mr-4" /> Bedroom Furniture
          </h1>
          <p className="text-lg text-blue-100 max-w-2xl">
            Create your perfect sanctuary with our collection of beds, dressers, nightstands, and bedroom sets.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <span className="font-medium">🛏️ Bed sets up to 35% off</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <FaTruck className="inline mr-2" />
              <span>Free Mattress Delivery</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Controls */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-3 md:mb-0">
              <span className="text-gray-600">Showing </span>
              <span className="font-bold">{bedroomProducts.length}</span>
              <span className="text-gray-600"> bedroom products</span>
            </div>
            
            <div className="flex items-center">
              <FaSort className="text-gray-500 mr-2" />
              <select 
                className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="bed-size">Bed Size</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {bedroomProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bed Sizes Guide */}
        <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Bed Size Guide</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl mb-2">👑</div>
              <h4 className="font-bold text-blue-700 mb-1">King Size</h4>
              <p className="text-sm text-gray-600">76" x 80"</p>
              <p className="text-xs text-gray-500">Perfect for couples</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl mb-2">👸</div>
              <h4 className="font-bold text-blue-700 mb-1">Queen Size</h4>
              <p className="text-sm text-gray-600">60" x 80"</p>
              <p className="text-xs text-gray-500">Most popular size</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl mb-2">🛌</div>
              <h4 className="font-bold text-blue-700 mb-1">Full Size</h4>
              <p className="text-sm text-gray-600">54" x 75"</p>
              <p className="text-xs text-gray-500">Great for singles</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl mb-2">🛏️</div>
              <h4 className="font-bold text-blue-700 mb-1">Twin Size</h4>
              <p className="text-sm text-gray-600">38" x 75"</p>
              <p className="text-xs text-gray-500">Kids & guest rooms</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-bold text-gray-800 mb-2">🎯 Under-Bed Storage</h4>
            <p className="text-sm text-gray-600">Maximize space with built-in storage solutions</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-bold text-gray-800 mb-2">🔇 Quiet-Close Drawers</h4>
            <p className="text-sm text-gray-600">No more slamming drawers in the night</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-bold text-gray-800 mb-2">⚡ Built-in USB Ports</h4>
            <p className="text-sm text-gray-600">Charge devices conveniently from bed</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bedroom;