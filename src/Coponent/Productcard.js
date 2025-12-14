import React from 'react';
import { FaStar, FaHeart, FaShoppingCart } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  return (
    <div className="group relative bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
      {/* Sale Badge */}
      {product.onSale && (
        <div className="absolute top-3 left-3 z-10 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
          SALE {product.discount}% OFF
        </div>
      )}
      
      {/* Product Image */}
      <div className="relative h-48 md:h-56 overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      
      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-1">
          {product.name}
        </h3>
        
        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <span className={`font-bold ${product.onSale ? 'text-red-600' : 'text-gray-900'}`}>
              ${product.price?.toLocaleString() || '0'}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through ml-2">
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          
          <button className="bg-amber-700 text-white p-2 rounded-full hover:bg-amber-800 transition">
            <FaShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;