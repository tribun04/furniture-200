import React, { useState } from 'react';
import { FaTag, FaClock, FaFire, FaStar, FaShoppingCart, FaTruck, FaShieldAlt } from 'react-icons/fa';
import ProductCard from './Coponent/Productcard';

const Sale = () => {
  const [sortBy, setSortBy] = useState('featured');
  
  const saleProducts = [
    {
      id: 1,
      name: 'Modern Leather Sectional Sofa',
      category: 'Living Room',
      price: 1299,
      originalPrice: 2199,
      discount: 41,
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
      name: 'Queen Size Bed Frame with Storage',
      category: 'Bedroom',
      price: 599,
      originalPrice: 999,
      discount: 40,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
      rating: 4.3,
      reviews: 89,
      freeShipping: true,
      brand: 'Sleep Comfort',
      style: 'Contemporary',
      color: 'Walnut'
    },
    {
      id: 3,
      name: '6-Piece Dining Table Set',
      category: 'Dining',
      price: 899,
      originalPrice: 1499,
      discount: 40,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1612092848251-d2c518d2e482?w=800&q=80',
      rating: 4.7,
      reviews: 204,
      freeShipping: true,
      brand: 'Family Dining',
      style: 'Farmhouse',
      color: 'Brown'
    },
    {
      id: 4,
      name: 'Ergonomic Office Chair',
      category: 'Office',
      price: 299,
      originalPrice: 499,
      discount: 40,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
      rating: 4.6,
      reviews: 156,
      freeShipping: false,
      shipping: 49,
      brand: 'WorkSmart',
      style: 'Ergonomic',
      color: 'Black'
    },
    {
      id: 5,
      name: 'Patio Dining Set with Umbrella',
      category: 'Outdoor',
      price: 799,
      originalPrice: 1299,
      discount: 38,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80',
      rating: 4.4,
      reviews: 93,
      freeShipping: true,
      brand: 'Outdoor Living',
      style: 'Rattan',
      color: 'Brown'
    },
    {
      id: 6,
      name: 'TV Stand with Storage & LED Lights',
      category: 'Living Room',
      price: 349,
      originalPrice: 599,
      discount: 42,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?w=800&q=80',
      rating: 4.2,
      reviews: 67,
      freeShipping: true,
      brand: 'Media Solutions',
      style: 'Modern',
      color: 'Black'
    },
    {
      id: 7,
      name: 'Dresser with Soft-Close Drawers',
      category: 'Bedroom',
      price: 459,
      originalPrice: 799,
      discount: 43,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',
      rating: 4.3,
      reviews: 89,
      freeShipping: true,
      brand: 'Bedroom Essentials',
      style: 'Traditional',
      color: 'White'
    },
    {
      id: 8,
      name: 'L-Shaped Gaming Desk',
      category: 'Office',
      price: 399,
      originalPrice: 699,
      discount: 43,
      onSale: true,
      image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&q=80',
      rating: 4.5,
      reviews: 156,
      freeShipping: true,
      brand: 'Gamer Pro',
      style: 'Modern',
      color: 'Black'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sale Hero Banner */}
      <div className="bg-gradient-to-r from-red-600 to-red-800 text-white py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <FaFire className="text-4xl md:text-5xl mx-auto mb-4" />
          <h1 className="text-4xl md:text-6xl font-bold mb-4">MEGA SALE</h1>
          <p className="text-xl md:text-2xl text-red-100 mb-6">Up to 70% Off Everything</p>
          <div className="inline-block bg-white text-red-600 text-2xl md:text-3xl font-bold px-6 md:px-8 py-3 md:py-4 rounded-lg animate-pulse">
            🎉 FLASH SALE: ENDS SOON 🎉
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Sale Categories */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-8 md:mb-12">
          {[
            { name: 'Living Room', icon: '🛋️', discount: '60%' },
            { name: 'Bedroom', icon: '🛏️', discount: '55%' },
            { name: 'Dining', icon: '🍽️', discount: '50%' },
            { name: 'Office', icon: '💼', discount: '45%' },
            { name: 'Outdoor', icon: '🌳', discount: '40%' },
            { name: 'Clearance', icon: '🔥', discount: '70%' }
          ].map((cat) => (
            <a
              key={cat.name}
              href={`/${cat.name.toLowerCase().replace(' ', '-')}`}
              className="bg-white p-3 md:p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition text-center group"
            >
              <div className="text-2xl mb-2">{cat.icon}</div>
              <h3 className="font-bold text-gray-800 text-sm md:text-base group-hover:text-red-600">{cat.name}</h3>
              <div className="text-xs md:text-sm text-red-600 font-bold mt-1">UP TO {cat.discount} OFF</div>
            </a>
          ))}
        </div>

        {/* Timer */}
        <div className="bg-gradient-to-r from-amber-900 to-amber-800 text-white p-4 md:p-6 rounded-xl mb-8 md:mb-12 text-center">
          <div className="flex items-center justify-center mb-4">
            <FaClock className="mr-3" />
            <h2 className="text-xl md:text-2xl font-bold">Sale Ends In:</h2>
          </div>
          <div className="grid grid-cols-4 gap-2 md:gap-4 max-w-md mx-auto">
            {[
              { value: '02', label: 'Days' },
              { value: '12', label: 'Hours' },
              { value: '45', label: 'Minutes' },
              { value: '30', label: 'Seconds' }
            ].map((item) => (
              <div key={item.label} className="bg-white/20 backdrop-blur-sm p-2 md:p-4 rounded-lg">
                <div className="text-2xl md:text-3xl font-bold">{item.value}</div>
                <div className="text-xs md:text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-3 md:mb-0">
              <span className="text-gray-600">Showing </span>
              <span className="font-bold">{saleProducts.length}</span>
              <span className="text-gray-600"> sale products</span>
            </div>
            
            <div className="flex items-center">
              <span className="text-gray-600 mr-2">Sort by:</span>
              <select 
                className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="discount-high">Highest Discount</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Hot Sale Items</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {saleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Promo Banner */}
        <div className="mt-8 md:mt-12 bg-gradient-to-r from-red-500 via-red-600 to-red-700 text-white p-6 md:p-8 rounded-xl md:rounded-2xl text-center">
          <FaTag className="text-3xl md:text-4xl mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-bold mb-2">EXTRA 15% OFF</h2>
          <p className="text-lg md:text-xl mb-4">Use code: <span className="font-black text-2xl md:text-3xl">SALE2024</span></p>
          <p className="text-red-100 text-sm md:text-base">Limited time offer. Minimum purchase $299. Exclusions apply.</p>
        </div>

        {/* Features */}
        <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200 text-center">
            <FaTruck className="text-2xl md:text-3xl text-red-600 mx-auto mb-3 md:mb-4" />
            <h4 className="font-bold text-gray-800 mb-2">Free Shipping</h4>
            <p className="text-sm text-gray-600">On all sale items over $199</p>
          </div>
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200 text-center">
            <FaShieldAlt className="text-2xl md:text-3xl text-red-600 mx-auto mb-3 md:mb-4" />
            <h4 className="font-bold text-gray-800 mb-2">Extended Warranty</h4>
            <p className="text-sm text-gray-600">3-year warranty included</p>
          </div>
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-200 text-center">
            <div className="text-2xl md:text-3xl text-red-600 mx-auto mb-3 md:mb-4">30</div>
            <h4 className="font-bold text-gray-800 mb-2">Day Returns</h4>
            <p className="text-sm text-gray-600">Hassle-free returns</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sale;