import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';
import { 
  FaStar, 
  FaShoppingCart, 
  FaHeart, 
  FaEye,
  FaTruck,
  FaShieldAlt,
  FaLeaf
} from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

const productsData = [
  {
    "id": 1,
    "name": "Bora Corner Sofa",
    "price": "$1,860.00",
    "originalPrice": "$2,200.00",
    "category": "Living Room",
    "images": [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2158&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1992&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616128417859-3a984dd35f02?q=80&w=2072&auto=format&fit=crop"
    ],
    "description": "A comfortable and elegant corner sofa with premium upholstery",
    "rating": 4.8,
    "reviews": 142,
    "tags": ["Best Seller", "New Arrival"],
    "features": ["Premium Fabric", "5-Year Warranty", "Modular Design"]
  },
  {
    "id": 2,
    "name": "Modern Dining Set",
    "price": "$2,450.00",
    "originalPrice": "$2,900.00",
    "category": "Dining",
    "images": [
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2070&auto=format&fit=crop"
    ],
    "description": "Contemporary dining table with matching chairs",
    "rating": 4.9,
    "reviews": 89,
    "tags": ["Premium", "Sale"],
    "features": ["Solid Wood", "Seats 6", "Easy Clean"]
  },
  {
    "id": 3,
    "name": "King Size Bed Frame",
    "price": "$1,950.00",
    "category": "Bedroom",
    "images": [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=2127&auto=format&fit=crop"
    ],
    "description": "Luxurious king size bed with built-in storage",
    "rating": 4.7,
    "reviews": 203,
    "tags": ["Storage", "Premium"],
    "features": ["Storage Drawers", "Solid Oak", "Headboard"]
  },
  {
    "id": 4,
    "name": "Office Desk Pro",
    "price": "$890.00",
    "originalPrice": "$1,100.00",
    "category": "Office",
    "images": [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1931&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=2070&auto=format&fit=crop"
    ],
    "description": "Ergonomic office desk with cable management",
    "rating": 4.6,
    "reviews": 67,
    "tags": ["Ergonomic", "Sale"],
    "features": ["Cable Management", "Adjustable Height", "Large Surface"]
  },
  {
    "id": 5,
    "name": "Coffee Table Set",
    "price": "$650.00",
    "category": "Living Room",
    "images": [
      "https://images.unsplash.com/photo-1612282131291-5c86c5c6ca5e?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594125674956-61a9b49c8ecc?q=80&w=1974&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2158&auto=format&fit=crop"
    ],
    "description": "Nesting coffee tables in premium wood finish",
    "rating": 4.5,
    "reviews": 45,
    "tags": ["Modern", "Nesting"],
    "features": ["Set of 3", "Walnut Finish", "Water Resistant"]
  },
  {
    "id": 6,
    "name": "Accent Armchair",
    "price": "$420.00",
    "category": "Chairs",
    "images": [
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1964&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1992&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2158&auto=format&fit=crop"
    ],
    "description": "Comfortable accent chair with premium upholstery",
    "rating": 4.8,
    "reviews": 92,
    "tags": ["Velvet", "Best Seller"],
    "features": ["Premium Velvet", "Solid Wood Legs", "Comfort Cushion"]
  },
  {
    "id": 7,
    "name": "Modern Wardrobe",
    "price": "$1,850.00",
    "category": "Storage",
    "images": [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1931&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=2127&auto=format&fit=crop"
    ],
    "description": "Spacious wardrobe with sliding doors and drawers",
    "rating": 4.9,
    "reviews": 78,
    "tags": ["Storage", "Premium"],
    "features": ["Sliding Doors", "6 Drawers", "Mirror"]
  },
  {
    "id": 8,
    "name": "Outdoor Dining Set",
    "price": "$1,250.00",
    "originalPrice": "$1,500.00",
    "category": "Outdoor",
    "images": [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512212621149-107ffe572d2f?q=80&w=2080&auto=format&fit=crop"
    ],
    "description": "Weather-resistant outdoor dining furniture set",
    "rating": 4.7,
    "reviews": 56,
    "tags": ["Outdoor", "Weatherproof", "Sale"],
    "features": ["Weather Resistant", "Seats 4", "UV Protected"]
  }
];

export default function ProductSlider() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const fetchRandomProducts = () => {
    try {
      const shuffled = [...productsData].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, 8);
      setProducts(selected);
      setIsLoading(false);
    } catch (err) {
      setError('Failed to load products');
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomProducts();
  }, []);

  if (isLoading) {
    return (
      <div className="py-20 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-600"></div>
        <p className="mt-4 text-gray-600">Loading premium furniture...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center">
        <p className="text-red-600">{error}</p>
        <button 
          onClick={fetchRandomProducts}
          className="mt-4 px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Featured Collection
          </h2>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto mb-8">
            Discover our handpicked selection of premium furniture pieces
          </p>
          
          {/* Features Bar */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center mr-3">
                <FaTruck className="text-amber-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">Free Shipping</div>
                <div className="text-sm text-gray-500">Over $499</div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center mr-3">
                <FaShieldAlt className="text-amber-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">5-Year Warranty</div>
                <div className="text-sm text-gray-500">Quality Guaranteed</div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center mr-3">
                <FaLeaf className="text-amber-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">Eco-Friendly</div>
                <div className="text-sm text-gray-500">Sustainable Materials</div>
              </div>
            </div>
          </div>
        </div>

        {/* Swiper Container */}
        <div className="relative">
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 }
            }}
            pagination={{ 
              clickable: true,
              bulletClass: 'swiper-pagination-bullet bg-gray-300',
              bulletActiveClass: 'swiper-pagination-bullet-active bg-amber-600'
            }}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="!pb-12"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id}>
                <div 
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full"
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  {/* Product Image Container */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Product Tags */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {product.tags?.map((tag, index) => (
                        <span 
                          key={index} 
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            tag === "Best Seller" ? "bg-amber-600 text-white" :
                            tag === "New Arrival" ? "bg-green-600 text-white" :
                            tag === "Premium" ? "bg-purple-600 text-white" :
                            "bg-red-600 text-white"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {/* Action Buttons on Hover */}
                    <div className={`absolute inset-0 bg-black/40 flex items-center justify-center space-x-4 transition-opacity duration-300 ${
                      hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                    }`}>
                      <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:bg-amber-50 transition-transform hover:scale-110">
                        <FaHeart className="text-gray-700" />
                      </button>
                      <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:bg-amber-50 transition-transform hover:scale-110">
                        <FaEye className="text-gray-700" />
                      </button>
                      <button className="w-12 h-12 rounded-full bg-amber-600 text-white flex items-center justify-center hover:bg-amber-700 transition-transform hover:scale-110">
                        <FaShoppingCart />
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <div className="mb-2">
                      <span className="text-sm font-medium text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                        {product.category}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-amber-700 transition">
                      {product.name}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    
                    {/* Rating */}
                    <div className="flex items-center mb-4">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <FaStar 
                            key={i} 
                            className={`text-sm ${
                              i < Math.floor(product.rating) ? "text-amber-400" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="ml-2 text-gray-500 text-sm">
                        {product.rating} ({product.reviews} reviews)
                      </span>
                    </div>
                    
                    {/* Price */}
                    <div className="flex items-center mb-6">
                      <span className="text-2xl font-bold text-gray-900">
                        {product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="ml-3 text-gray-400 line-through">
                          {product.originalPrice}
                        </span>
                      )}
                    </div>
                    
                    {/* Quick Features */}
                    <div className="mb-6">
                      <div className="text-sm font-medium text-gray-700 mb-2">Features:</div>
                      <div className="flex flex-wrap gap-2">
                        {product.features?.slice(0, 2).map((feature, index) => (
                          <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <Link 
                        to={`/product/${product.id}`}
                        className="flex-1 bg-amber-600 text-white py-3 rounded-lg hover:bg-amber-700 transition font-medium text-center"
                      >
                        View Details
                      </Link>
                      <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-amber-600 hover:text-white transition">
                        <FaShoppingCart />
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          
          {/* Custom Navigation Buttons */}
          <div className="swiper-button-prev !text-amber-600 !w-12 !h-12 !rounded-full !bg-white !shadow-lg hover:!bg-amber-50 transition"></div>
          <div className="swiper-button-next !text-amber-600 !w-12 !h-12 !rounded-full !bg-white !shadow-lg hover:!bg-amber-50 transition"></div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <Link 
            to="/shop"
            className="inline-flex items-center px-8 py-3 border-2 border-amber-600 text-amber-600 rounded-full hover:bg-amber-600 hover:text-white transition-all duration-300 font-semibold text-lg"
          >
            Browse All Collections
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </Link>
        </div>
      </div>

      {/* Custom CSS for Swiper */}
      <style jsx>{`
        .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          opacity: 1;
        }
        
        .swiper-pagination-bullet-active {
          transform: scale(1.2);
        }
        
        .swiper-button-prev:after,
        .swiper-button-next:after {
          font-size: 1rem;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}