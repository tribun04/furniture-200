import React, { useState } from 'react';
import { FaSun, FaTree, FaUmbrellaBeach, FaFilter, FaSort, FaTruck, FaShieldAlt } from 'react-icons/fa';
import Productcard from './Coponent/Productcard';

const Outdoor = () => {
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  
  const outdoorProducts = [
    {
      id: 1,
      name: 'Rattan Patio Dining Set',
      category: 'Outdoor',
      price: 899,
      originalPrice: 1299,
      discount: 31,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80',
      rating: 4.5,
      reviews: 128,
      freeShipping: true,
      brand: 'Garden Living',
      style: 'Rattan',
      color: 'Brown',
      seats: 6
    },
    {
      id: 2,
      name: 'Outdoor Lounge Chair',
      category: 'Outdoor',
      price: 249,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
      rating: 4.2,
      reviews: 89,
      freeShipping: true,
      brand: 'Patio Comfort',
      style: 'Modern',
      color: 'Gray'
    },
    {
      id: 3,
      name: 'Teak Wood Garden Bench',
      category: 'Outdoor',
      price: 399,
      originalPrice: 599,
      discount: 33,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80',
      rating: 4.7,
      reviews: 204,
      freeShipping: false,
      shipping: 79,
      brand: 'Natural Woods',
      style: 'Traditional',
      color: 'Teak'
    },
    {
      id: 4,
      name: 'Outdoor Umbrella with Base',
      category: 'Outdoor',
      price: 199,
      image: 'https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?w=800&q=80',
      rating: 4.3,
      reviews: 156,
      freeShipping: true,
      brand: 'Sun Shade',
      style: 'Modern',
      color: 'Beige'
    },
    {
      id: 5,
      name: 'Fire Pit Table',
      category: 'Outdoor',
      price: 459,
      originalPrice: 699,
      discount: 34,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',
      rating: 4.4,
      reviews: 93,
      freeShipping: true,
      brand: 'Warm Evenings',
      style: 'Contemporary',
      color: 'Black'
    },
    {
      id: 6,
      name: 'Outdoor Sofa Set',
      category: 'Outdoor',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&q=80',
      rating: 4.6,
      reviews: 156,
      freeShipping: true,
      brand: 'Luxury Outdoor',
      style: 'Modern',
      color: 'White'
    },
    {
      id: 7,
      name: 'Hammock with Stand',
      category: 'Outdoor',
      price: 159,
      originalPrice: 249,
      discount: 36,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      rating: 4.8,
      reviews: 287,
      freeShipping: true,
      brand: 'Relax Zone',
      style: 'Casual',
      color: 'Blue'
    },
    {
      id: 8,
      name: 'Outdoor Bar Set',
      category: 'Outdoor',
      price: 699,
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      rating: 4.5,
      reviews: 132,
      freeShipping: true,
      brand: 'Entertain Pro',
      style: 'Modern',
      color: 'Gray'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-green-900 to-green-800 text-white py-12">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 flex items-center">
            <FaTree className="mr-4" /> Outdoor Furniture
          </h1>
          <p className="text-lg text-green-100 max-w-2xl">
            Create your perfect outdoor oasis with weather-resistant furniture designed for comfort and durability.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <FaSun className="inline mr-2" />
              <span>UV Protected Materials</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <span className="font-medium">Weather Resistant</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <span className="font-medium">Free Assembly Available</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <a href="/" className="hover:text-green-700">Home</a> 
          <span className="mx-2">/</span>
          <span className="font-medium text-gray-800">Outdoor Furniture</span>
        </div>

        {/* Controls */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-3 md:mb-0">
              <span className="text-gray-600">Showing </span>
              <span className="font-bold">{outdoorProducts.length}</span>
              <span className="text-gray-600"> outdoor products</span>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Mobile Filter Button */}
              <button 
                className="md:hidden flex items-center border rounded-lg px-4 py-2 text-sm"
                onClick={() => setShowFilters(!showFilters)}
              >
                <FaFilter className="mr-2" /> Filters
              </button>
              
              <div className="flex items-center">
                <FaSort className="text-gray-500 mr-2" />
                <select 
                  className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="newest">Newest Arrivals</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Filters */}
        {showFilters && (
          <div className="md:hidden bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-bold text-gray-700 mb-2">Type</h4>
                {['Dining Sets', 'Lounge', 'Umbrellas', 'Fire Pits'].map(type => (
                  <label key={type} className="flex items-center mb-2">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">{type}</span>
                  </label>
                ))}
              </div>
              <div>
                <h4 className="font-bold text-gray-700 mb-2">Material</h4>
                {['Teak', 'Rattan', 'Metal', 'Resin'].map(material => (
                  <label key={material} className="flex items-center mb-2">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">{material}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {outdoorProducts.map((product) => (
            <Productcard key={product.id} product={product} />
          ))}
        </div>

        {/* Outdoor Features */}
        <div className="mt-8 md:mt-12 bg-green-50 border border-green-200 rounded-xl p-6 md:p-8">
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <FaUmbrellaBeach className="mr-3 text-green-600" /> 
            Outdoor Furniture Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <div className="text-center p-4 border rounded-lg bg-white">
              <div className="text-3xl mb-3">☔</div>
              <h4 className="font-bold text-gray-800 mb-2">Weather Resistant</h4>
              <p className="text-sm text-gray-600">All-weather materials built to last through seasons</p>
            </div>
            <div className="text-center p-4 border rounded-lg bg-white">
              <div className="text-3xl mb-3">🛡️</div>
              <h4 className="font-bold text-gray-800 mb-2">5-Year Warranty</h4>
              <p className="text-sm text-gray-600">Fade and rust protection guaranteed</p>
            </div>
            <div className="text-center p-4 border rounded-lg bg-white">
              <div className="text-3xl mb-3">🧹</div>
              <h4 className="font-bold text-gray-800 mb-2">Easy Maintenance</h4>
              <p className="text-sm text-gray-600">Simple cleaning with just soap and water</p>
            </div>
          </div>
        </div>

        {/* Materials Guide */}
        <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Outdoor Material Guide</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 border rounded-lg hover:bg-green-50 transition">
              <h4 className="font-bold text-green-700 mb-2">🪵 Teak Wood</h4>
              <p className="text-sm text-gray-600 mb-2">Natural oil content, ages beautifully to silver-gray</p>
              <div className="text-xs text-green-600 font-medium">Best for: Luxury, durability</div>
            </div>
            <div className="p-4 border rounded-lg hover:bg-green-50 transition">
              <h4 className="font-bold text-green-700 mb-2">🎋 Synthetic Rattan</h4>
              <p className="text-sm text-gray-600 mb-2">Lightweight, stylish, UV-resistant, all-weather</p>
              <div className="text-xs text-green-600 font-medium">Best for: Modern patios</div>
            </div>
            <div className="p-4 border rounded-lg hover:bg-green-50 transition">
              <h4 className="font-bold text-green-700 mb-2">🔩 Powder-Coated Aluminum</h4>
              <p className="text-sm text-gray-600 mb-2">Rust-proof, lightweight, modern look</p>
              <div className="text-xs text-green-600 font-medium">Best for: Poolside</div>
            </div>
            <div className="p-4 border rounded-lg hover:bg-green-50 transition">
              <h4 className="font-bold text-green-700 mb-2">🔄 Resin Wicker</h4>
              <p className="text-sm text-gray-600 mb-2">All-weather, easy to clean, retains shape</p>
              <div className="text-xs text-green-600 font-medium">Best for: High humidity</div>
            </div>
          </div>
        </div>

        {/* Care Tips */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">🌦️ Seasonal Care Tips</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Cover furniture during winter or harsh weather</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Clean regularly with mild soap and water</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Apply teak oil annually for natural wood</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Store cushions in dry place when not in use</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">⚡ Quick Assembly Service</h3>
            <p className="text-sm text-gray-600 mb-4">Our professional team can assemble your outdoor furniture for you.</p>
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-amber-700">$99</span>
                <span className="text-sm text-gray-600 ml-2">Standard Assembly</span>
              </div>
              <button className="bg-amber-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-amber-800 transition">
                Schedule Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Outdoor;