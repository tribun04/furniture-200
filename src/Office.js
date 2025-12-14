import React, { useState } from 'react';
import { FaDesktop, FaFilter, FaSort, FaTruck, FaChair, FaStar } from 'react-icons/fa';
import ProductCard from './Coponent/Productcard';

const Office = () => {
  const [sortBy, setSortBy] = useState('featured');
  
  const officeProducts = [
    {
      id: 1,
      name: 'Ergonomic Office Chair',
      category: 'Office',
      price: 399,
      originalPrice: 599,
      discount: 33,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
      rating: 4.5,
      reviews: 128,
      freeShipping: true,
      brand: 'WorkSmart',
      style: 'Ergonomic',
      color: 'Black'
    },
    {
      id: 2,
      name: 'L-Shaped Desk with Drawers',
      category: 'Office',
      price: 499,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
      rating: 4.2,
      reviews: 89,
      freeShipping: true,
      brand: 'Office Pro',
      style: 'Modern',
      color: 'White'
    },
    {
      id: 3,
      name: 'Standing Desk Converter',
      category: 'Office',
      price: 299,
      originalPrice: 449,
      discount: 33,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?w=800&q=80',
      rating: 4.7,
      reviews: 204,
      freeShipping: false,
      shipping: 49,
      brand: 'Health Workspace',
      style: 'Adjustable',
      color: 'Black'
    },
    {
      id: 4,
      name: 'Filing Cabinet with Lock',
      category: 'Office',
      price: 199,
      image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',
      rating: 4.3,
      reviews: 156,
      freeShipping: true,
      brand: 'Secure Files',
      style: 'Traditional',
      color: 'Gray'
    },
    {
      id: 5,
      name: 'Bookcase with Glass Doors',
      category: 'Office',
      price: 349,
      originalPrice: 499,
      discount: 30,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80',
      rating: 4.4,
      reviews: 93,
      freeShipping: true,
      brand: 'Library Style',
      style: 'Traditional',
      color: 'Cherry'
    },
    {
      id: 6,
      name: 'Executive Desk Set',
      category: 'Office',
      price: 899,
      image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&q=80',
      rating: 4.6,
      reviews: 156,
      freeShipping: true,
      brand: 'Executive Series',
      style: 'Luxury',
      color: 'Mahogany'
    },
    {
      id: 7,
      name: 'Monitor Stand with Storage',
      category: 'Office',
      price: 89,
      originalPrice: 129,
      discount: 31,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80',
      rating: 4.1,
      reviews: 78,
      freeShipping: true,
      brand: 'Desk Organizer',
      style: 'Modern',
      color: 'Walnut'
    },
    {
      id: 8,
      name: 'Conference Table',
      category: 'Office',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&q=80',
      rating: 4.8,
      reviews: 312,
      freeShipping: true,
      brand: 'Meeting Pro',
      style: 'Contemporary',
      color: 'Oak',
      seats: 8
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 flex items-center">
            <FaDesktop className="mr-4" /> Office Furniture
          </h1>
          <p className="text-lg text-gray-100 max-w-2xl">
            Create a productive workspace with ergonomic chairs, functional desks, and organized storage solutions.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <span className="font-medium">💼 Ergonomic chairs up to 35% off</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <FaChair className="inline mr-2" />
              <span>Designed for comfort & productivity</span>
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
              <span className="font-bold">{officeProducts.length}</span>
              <span className="text-gray-600"> office products</span>
            </div>
            
            <div className="flex items-center">
              <FaSort className="text-gray-500 mr-2" />
              <select 
                className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-500"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="ergonomic">Ergonomic First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {officeProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Workspace Types */}
        <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Workspace Solutions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 border rounded-lg">
              <div className="text-4xl mb-3">🏠</div>
              <h4 className="font-bold text-gray-700 mb-2">Home Office</h4>
              <p className="text-sm text-gray-600 mb-3">Compact solutions for remote work & study</p>
              <div className="text-xs text-gray-500">Desks, chairs, storage</div>
            </div>
            <div className="text-center p-6 border rounded-lg">
              <div className="text-4xl mb-3">🏢</div>
              <h4 className="font-bold text-gray-700 mb-2">Corporate Office</h4>
              <p className="text-sm text-gray-600 mb-3">Professional furniture for business environments</p>
              <div className="text-xs text-gray-500">Conference tables, filing</div>
            </div>
            <div className="text-center p-6 border rounded-lg">
              <div className="text-4xl mb-3">🎮</div>
              <h4 className="font-bold text-gray-700 mb-2">Gaming Setup</h4>
              <p className="text-sm text-gray-600 mb-3">Specialized furniture for gamers & streamers</p>
              <div className="text-xs text-gray-500">Racing chairs, LED desks</div>
            </div>
          </div>
        </div>

        {/* Ergonomic Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h4 className="font-bold text-gray-800 mb-2">🔄 Adjustable Height</h4>
            <p className="text-sm text-gray-600">Customize desk height for sitting or standing</p>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h4 className="font-bold text-gray-800 mb-2">📐 Lumbar Support</h4>
            <p className="text-sm text-gray-600">Proper back support for all-day comfort</p>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h4 className="font-bold text-gray-800 mb-2">🔌 Built-in Power</h4>
            <p className="text-sm text-gray-600">USB ports & outlets integrated into desks</p>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h4 className="font-bold text-gray-800 mb-2">🎯 Cable Management</h4>
            <p className="text-sm text-gray-600">Keep cords organized and out of sight</p>
          </div>
        </div>

        {/* Desk Size Guide */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Desk Size Recommendations</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-bold text-blue-700 mb-2">Small (48")</h4>
              <p className="text-sm text-gray-600">Perfect for: Laptop, monitor, basic work</p>
              <p className="text-xs text-gray-500">Best for: Limited space, students</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-bold text-blue-700 mb-2">Medium (60")</h4>
              <p className="text-sm text-gray-600">Perfect for: Dual monitors, paperwork</p>
              <p className="text-xs text-gray-500">Best for: Home offices, professionals</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-bold text-blue-700 mb-2">Large (72"+ or L-Shaped)</h4>
              <p className="text-sm text-gray-600">Perfect for: Multiple monitors, projects</p>
              <p className="text-xs text-gray-500">Best for: Gaming, creative work</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Office;