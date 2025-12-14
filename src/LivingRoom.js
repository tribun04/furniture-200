import React, { useState } from 'react';
import { FaCouch, FaFilter, FaSort, FaTruck, FaShieldAlt, FaStar } from 'react-icons/fa';
import ProductCard from './Coponent/Productcard';

const LivingRoom = () => {
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  
  const livingRoomProducts = [
    {
      id: 1,
      name: 'Modern Leather Sectional Sofa',
      category: 'Living Room',
      price: 1899,
      originalPrice: 2499,
      discount: 24,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
      rating: 4.5,
      reviews: 128,
      freeShipping: true,
      brand: 'Luxury Living',
      style: 'Modern',
      color: 'Gray'
    },
    {
      id: 2,
      name: 'Mid-Century Wood Coffee Table',
      category: 'Living Room',
      price: 349,
      image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80',
      rating: 4.2,
      reviews: 89,
      freeShipping: true,
      brand: 'Vintage Vibes',
      style: 'Mid-Century',
      color: 'Walnut'
    },
    {
      id: 3,
      name: 'Contemporary Fabric Loveseat',
      category: 'Living Room',
      price: 799,
      originalPrice: 999,
      discount: 20,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
      rating: 4.3,
      reviews: 67,
      freeShipping: false,
      shipping: 99,
      brand: 'Comfort Line',
      style: 'Contemporary',
      color: 'Blue'
    },
    {
      id: 4,
      name: 'Industrial TV Stand with Storage',
      category: 'Living Room',
      price: 599,
      image: 'https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?w=800&q=80',
      rating: 4.7,
      reviews: 204,
      freeShipping: true,
      brand: 'Urban Loft',
      style: 'Industrial',
      color: 'Black'
    },
    {
      id: 5,
      name: 'Traditional Wingback Chair',
      category: 'Living Room',
      price: 459,
      originalPrice: 599,
      discount: 23,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',
      rating: 4.4,
      reviews: 93,
      freeShipping: true,
      brand: 'Classic Comfort',
      style: 'Traditional',
      color: 'Beige'
    },
    {
      id: 6,
      name: 'Minimalist Fabric Sofa Bed',
      category: 'Living Room',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&q=80',
      rating: 4.6,
      reviews: 156,
      freeShipping: true,
      brand: 'Space Saver',
      style: 'Modern',
      color: 'White'
    },
    {
      id: 7,
      name: 'Glass Top Console Table',
      category: 'Living Room',
      price: 299,
      originalPrice: 449,
      discount: 33,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80',
      rating: 4.1,
      reviews: 78,
      freeShipping: true,
      brand: 'Modern Glass',
      style: 'Contemporary',
      color: 'Chrome'
    },
    {
      id: 8,
      name: 'Reclining Sectional with USB',
      category: 'Living Room',
      price: 2299,
      image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&q=80',
      rating: 4.8,
      reviews: 312,
      freeShipping: true,
      brand: 'Tech Comfort',
      style: 'Modern',
      color: 'Charcoal'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-amber-900 to-amber-800 text-white py-12">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 flex items-center">
            <FaCouch className="mr-4" /> Living Room Furniture
          </h1>
          <p className="text-lg text-amber-100 max-w-2xl">
            Transform your living space with our curated collection of sofas, sectionals, coffee tables, and entertainment units.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <span className="font-medium">🔥 Sectionals up to 40% off</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <FaTruck className="inline mr-2" />
              <span>Free Shipping over $499</span>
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
              <span className="font-bold">{livingRoomProducts.length}</span>
              <span className="text-gray-600"> living room products</span>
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
                  className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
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
                <h4 className="font-bold text-gray-700 mb-2">Style</h4>
                {['Modern', 'Traditional', 'Contemporary', 'Industrial'].map(style => (
                  <label key={style} className="flex items-center mb-2">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">{style}</span>
                  </label>
                ))}
              </div>
              <div>
                <h4 className="font-bold text-gray-700 mb-2">Color</h4>
                {['Gray', 'Beige', 'Blue', 'Black'].map(color => (
                  <label key={color} className="flex items-center mb-2">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">{color}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {livingRoomProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Features */}
        <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
            <FaTruck className="text-3xl text-amber-600 mx-auto mb-4" />
            <h4 className="font-bold text-gray-800 mb-2">White Glove Delivery</h4>
            <p className="text-sm text-gray-600">Professional delivery & setup included</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
            <FaShieldAlt className="text-3xl text-amber-600 mx-auto mb-4" />
            <h4 className="font-bold text-gray-800 mb-2">5-Year Warranty</h4>
            <p className="text-sm text-gray-600">Frame & construction guaranteed</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
            <div className="text-3xl text-amber-600 mx-auto mb-4">60</div>
            <h4 className="font-bold text-gray-800 mb-2">Day Comfort Trial</h4>
            <p className="text-sm text-gray-600">Love it or return it</p>
          </div>
        </div>

        {/* Style Guide */}
        <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Living Room Style Guide</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-4xl mb-3">🛋️</div>
              <h4 className="font-bold text-amber-700 mb-2">Sectional Sofas</h4>
              <p className="text-sm text-gray-600">Perfect for family rooms & large spaces</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">☕</div>
              <h4 className="font-bold text-amber-700 mb-2">Coffee Tables</h4>
              <p className="text-sm text-gray-600">Centerpiece of your living room</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">📺</div>
              <h4 className="font-bold text-amber-700 mb-2">TV Stands</h4>
              <p className="text-sm text-gray-600">Organize your entertainment center</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">💺</div>
              <h4 className="font-bold text-amber-700 mb-2">Accent Chairs</h4>
              <p className="text-sm text-gray-600">Add personality & extra seating</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LivingRoom;