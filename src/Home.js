import ProductTabs from "./Coponent/ProductTabs";
import Icone from "./image/cropped-Color-Icon.png"
import backgroundpng from "./image/m2_slider_02.png";
import backgroundpng1 from "./image/m2_slider_03.png";
import CompanyOverview from "./Coponent/CompanyOverview";
import { FaStar, FaChevronRight, FaArrowRight, FaTruck, FaShieldAlt, FaLeaf } from 'react-icons/fa';
import { MdChair, MdLocalOffer, MdVerified } from 'react-icons/md';

const Home = () => {
  const featuredCategories = [
    { name: "Living Room", count: 45, image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2158&auto=format&fit=crop" },
    { name: "Bedroom", count: 32, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070&auto=format&fit=crop" },
    { name: "Dining", count: 28, image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=2070&auto=format&fit=crop" },
    { name: "Office", count: 19, image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop" }
  ];

  const bestDeals = [
    { name: "Falcon Corner Sofa", price: "$449.00", originalPrice: "$599.00", rating: 4.8, image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=2070&auto=format&fit=crop" },
    { name: "Monolith Dining Set", price: "$649.00", originalPrice: "$799.00", rating: 4.9, image: "https://plus.unsplash.com/premium_photo-1673548917423-073963e7afc9?q=80&w=2071&auto=format&fit=crop" },
    { name: "Lina Chester Corner", price: "$829.00", originalPrice: "$999.00", rating: 4.7, image: "https://plus.unsplash.com/premium_photo-1683121150169-4b0f6c92a3ac?q=80&w=2009&auto=format&fit=crop" },
    { name: "Victory Armchair", price: "$319.00", originalPrice: "$399.00", rating: 4.5, image: "https://www.ikea.com/global/en/images/HFRD_SUSTA_COLLAB_IKEA_and_Bim_01_1_603a7cf112.jpg?f=xxl" }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-amber-50">
        <div className="container mx-auto px-6 py-16 md:py-24">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex-1 text-left lg:pr-8">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-medium mb-6">
                <MdVerified className="mr-2" /> Premium Quality Guaranteed
              </span>
              
              <h1 className="font-serif font-bold text-5xl md:text-7xl mb-8 text-gray-900 leading-tight">
                Craft Your <span className="text-amber-700">Perfect</span> Living Space
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl">
                Discover timeless furniture that blends elegance, comfort, and craftsmanship. 
                Transform every room into your personal sanctuary.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-amber-700 text-white rounded-full hover:bg-amber-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg font-medium flex items-center justify-center">
                  Explore Collection <FaArrowRight className="ml-3" />
                </button>
                <button className="px-8 py-4 border-2 border-amber-700 text-amber-700 rounded-full hover:bg-amber-50 transition-all duration-300 text-lg font-medium">
                  Book Design Consultation
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap gap-8 mt-12">
                <div className="flex items-center">
                  <FaTruck className="text-2xl text-amber-600 mr-3" />
                  <div>
                    <div className="font-semibold">Free Shipping</div>
                    <div className="text-sm text-gray-500">Over $499</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <FaShieldAlt className="text-2xl text-amber-600 mr-3" />
                  <div>
                    <div className="font-semibold">5-Year Warranty</div>
                    <div className="text-sm text-gray-500">On All Products</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <FaLeaf className="text-2xl text-amber-600 mr-3" />
                  <div>
                    <div className="font-semibold">Eco-Friendly</div>
                    <div className="text-sm text-gray-500">Sustainable Materials</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex-1 relative">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 to-amber-600 rounded-3xl opacity-20 blur-xl"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-transform duration-500 hover:scale-105">
                  <img
                    src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2158&auto=format&fit=crop"
                    alt="Elegant living room featuring a comfortable sofa with decorative pillows"
                    className="w-full h-[600px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                    <div className="text-white">
                      <div className="flex items-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} className="text-amber-400" />
                        ))}
                        <span className="ml-2">4.9 (128 Reviews)</span>
                      </div>
                      <h3 className="text-xl font-semibold">Modern Living Room Collection</h3>
                      <p className="text-amber-200">Starting from $899</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-amber-100 rounded-full opacity-50"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-amber-200 rounded-full opacity-30"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Shop By Room
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              Explore our curated collections for every space in your home
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredCategories.map((category, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="h-80 overflow-hidden">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-semibold mb-2">{category.name}</h3>
                  <p className="text-amber-200 mb-4">{category.count} Products</p>
                  <a 
                    href="#" 
                    className="inline-flex items-center text-white font-medium hover:text-amber-300 transition"
                  >
                    Shop Now <FaChevronRight className="ml-2" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <CompanyOverview />

      {/* Featured Products Showcase */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-2">
                Best Selling Furniture
              </h2>
              <p className="text-gray-600">Our most loved pieces by customers</p>
            </div>
            <a href="#" className="hidden md:flex items-center text-amber-700 font-semibold hover:text-amber-800 transition">
              View All Products <FaArrowRight className="ml-2" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestDeals.map((product, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-red-600 text-white text-sm font-semibold rounded-full">
                      Sale
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button className="px-6 py-3 bg-white text-gray-900 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      Quick View
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-amber-400 text-sm" />
                    ))}
                    <span className="ml-2 text-gray-500 text-sm">{product.rating}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center">
                    <span className="text-2xl font-bold text-gray-900">{product.price}</span>
                    <span className="ml-3 text-gray-400 line-through">{product.originalPrice}</span>
                  </div>
                  <button className="w-full mt-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-amber-700 hover:text-white transition-colors duration-300 font-medium">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 md:hidden">
            <a href="#" className="inline-flex items-center justify-center px-8 py-3 bg-amber-700 text-white rounded-full font-semibold hover:bg-amber-800 transition">
              View All Products <FaArrowRight className="ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-800 to-amber-600"></div>
              <div className="relative p-8 md:p-12 text-white">
                <span className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-medium mb-4">
                  Limited Time Offer
                </span>
                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  Summer Sale Up to 40% Off
                </h3>
                <p className="text-amber-100 mb-6">
                  Upgrade your home with premium furniture at unbeatable prices. Offer ends soon!
                </p>
                <button className="px-8 py-3 bg-white text-amber-700 rounded-full font-semibold hover:bg-gray-100 transition">
                  Shop the Sale
                </button>
                <div className="mt-8 flex items-center space-x-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold">02</div>
                    <div className="text-sm">Days</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold">14</div>
                    <div className="text-sm">Hours</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold">38</div>
                    <div className="text-sm">Minutes</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=2070&auto=format&fit=crop"
                alt="Interior Design Consultation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  Free Design Consultation
                </h3>
                <p className="text-gray-200 mb-6">
                  Our interior designers will help you create the perfect space.
                </p>
                <button className="px-8 py-3 bg-amber-600 text-white rounded-full font-semibold hover:bg-amber-700 transition">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Tabs */}
      <ProductTabs />

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Loved by Thousands
            </h2>
            <p className="text-gray-300 text-xl">What our customers say about us</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((_, index) => (
              <div key={index} className="bg-gray-800 rounded-2xl p-8 hover:bg-gray-750 transition-colors duration-300">
                <div className="flex items-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-200 mb-6 text-lg">
                  "The quality of the Falcon Corner Sofa exceeded my expectations. It's comfortable, stylish, and has transformed our living room completely."
                </p>
                <div className="flex items-center">
                  <img 
                    src={`https://i.pravatar.cc/150?img=${index + 10}`}
                    alt="Customer"
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <div className="font-semibold text-white">Sarah Johnson</div>
                    <div className="text-gray-400">Interior Designer</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="#" className="inline-flex items-center text-amber-400 font-semibold hover:text-amber-300 transition">
              Read All Reviews <FaArrowRight className="ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-amber-50 to-amber-100">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <MdChair className="text-5xl text-amber-600 mx-auto mb-6" />
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
              Stay Inspired
            </h2>
            <p className="text-gray-600 text-xl mb-8">
              Subscribe to receive design tips, exclusive offers, and new collection previews
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <button className="px-8 py-4 bg-amber-700 text-white rounded-full hover:bg-amber-800 transition font-semibold">
                Subscribe
              </button>
            </div>
            <p className="text-gray-500 text-sm mt-4">
              By subscribing, you agree to our Privacy Policy
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;