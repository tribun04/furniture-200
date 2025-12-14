import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  FaStar, 
  FaShoppingCart, 
  FaHeart, 
  FaTruck,
  FaShieldAlt,
  FaLeaf,
  FaCheck,
  FaChevronLeft,
  FaChevronRight,
  FaShareAlt,
  FaRuler,
  FaTag,
  FaInfoCircle
} from "react-icons/fa";
import SizeGuideModal from "./Coponent/SizeGuideModal";
import ProductSlider from "./Coponent/Slider";

const ProductDetails = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [quantities, setQuantities] = useState({});
  const [selectedColor, setSelectedColor] = useState(null);
  const [totalPrice, setTotalPrice] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    taxNumber: ""
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const colorOptions = [
    { id: 'walnut', name: 'Walnut Brown', hex: '#6E4629' },
    { id: 'oak', name: 'Oak Natural', hex: '#D4B996' },
    { id: 'mahogany', name: 'Mahogany Red', hex: '#420C09' },
    { id: 'charcoal', name: 'Charcoal Gray', hex: '#36454F' },
    { id: 'navy', name: 'Navy Blue', hex: '#000080' },
    { id: 'olive', name: 'Olive Green', hex: '#556B2F' },
    { id: 'cream', name: 'Cream White', hex: '#FFFDD0' },
    { id: 'black', name: 'Ebony Black', hex: '#000000' },
  ];

  const fabricOptions = [
    { id: 'leather', name: 'Premium Leather', price: 200 },
    { id: 'velvet', name: 'Luxury Velvet', price: 150 },
    { id: 'linen', name: 'Natural Linen', price: 100 },
    { id: 'cotton', name: 'Organic Cotton', price: 80 },
  ];

  const sizeOptions = [
    { id: 'small', name: 'Small (3-seater)', dimensions: '84" W x 36" D', price: 0 },
    { id: 'medium', name: 'Medium (4-seater)', dimensions: '96" W x 36" D', price: 300 },
    { id: 'large', name: 'Large (5-seater)', dimensions: '108" W x 36" D', price: 500 },
  ];

  // Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        // Simulate API call with mock data
        const mockProduct = {
          id: productId,
          name: "Bora Corner Sofa",
          basePrice: 1860,
          price: "$1,860.00",
          originalPrice: "$2,200.00",
          category: "Living Room",
          images: [
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2158&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1992&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1616128417859-3a984dd35f02?q=80&w=2072&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1512212621149-107ffe572d2f?q=80&w=2080&auto=format&fit=crop"
          ],
          description: "Experience ultimate comfort with our premium Bora Corner Sofa. Crafted from sustainable materials with a 5-year structural warranty. Features modular design, premium cushioning, and customizable configurations.",
          rating: 4.8,
          reviews: 142,
          tags: ["Best Seller", "New Arrival", "Premium"],
          features: [
            "100% Sustainable Wood Frame",
            "Premium High-Density Foam",
            "Removable, Washable Covers",
            "Modular Design",
            "5-Year Structural Warranty"
          ],
          specifications: {
            dimensions: "96\" W x 36\" D x 32\" H",
            weight: "120 lbs",
            material: "Solid Oak Frame, Premium Upholstery",
            assembly: "Professional Assembly Required",
            warranty: "5 Years"
          }
        };
        
        setProduct(mockProduct);
        
        const initialOptions = {};
        const initialQuantities = {};
        
        // Initialize options
        [...sizeOptions, ...fabricOptions].forEach(option => {
          initialOptions[option.id] = false;
          initialQuantities[option.id] = 1;
        });
        setSelectedOptions(initialOptions);
        setQuantities(initialQuantities);
        
        if (colorOptions.length > 0) {
          setSelectedColor(colorOptions[0].id);
        }
        
        // Select default size
        setSelectedOptions(prev => ({ ...prev, 'medium': true }));
        
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  // Calculate total price
  useEffect(() => {
    if (product) calculateTotalPrice();
  }, [selectedOptions, quantities, selectedColor, product]);

  const calculateTotalPrice = () => {
    if (!product) return;
    let calculatedTotal = product.basePrice || 1860;
    
    // Add selected options
    [...sizeOptions, ...fabricOptions].forEach(option => {
      if (selectedOptions[option.id]) {
        calculatedTotal += option.price * (quantities[option.id] || 1);
      }
    });
    
    setTotalPrice(calculatedTotal);
  };

  const handleOptionToggle = (optionId) => {
    setSelectedOptions(prev => ({ ...prev, [optionId]: !prev[optionId] }));
  };

  const handleQuantityChange = (optionId, newQuantity) => {
    const num = Math.max(1, Math.min(10, newQuantity));
    setQuantities(prev => ({ ...prev, [optionId]: num }));
  };

  const handleColorSelect = (colorId) => {
    setSelectedColor(colorId);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateForm = () => {
    const errors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      errors.name = "Name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      errors.email = "Please enter a valid email";
      isValid = false;
    }

    if (!formData.phone.trim()) {
      errors.phone = "Phone is required";
      isValid = false;
    }

    if (!formData.address.trim()) {
      errors.address = "Address is required";
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Reset form and redirect
      setFormData({ name: "", email: "", phone: "", address: "", taxNumber: "" });
      setShowModal(false);
      navigate('/thank-you');
      
    } catch (error) {
      console.error("Error submitting order:", error);
      alert("Failed to submit order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-600 mb-4"></div>
          <p className="text-gray-600">Loading premium furniture details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Product not found</p>
          <button 
            onClick={() => navigate('/shop')}
            className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
          >
            Browse Furniture
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <button onClick={() => navigate('/')} className="text-gray-600 hover:text-amber-700">Home</button>
            <span className="text-gray-400">/</span>
            <button onClick={() => navigate('/shop')} className="text-gray-600 hover:text-amber-700">Shop</button>
            <span className="text-gray-400">/</span>
            <span className="text-amber-700 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="container mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="md:flex">
            {/* Left Column - Images */}
            <div className="md:w-1/2 p-8">
              <div className="relative mb-6 h-[400px] overflow-hidden rounded-xl">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg hover:bg-white transition"
                >
                  <FaChevronLeft className="text-gray-700" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg hover:bg-white transition"
                >
                  <FaChevronRight className="text-gray-700" />
                </button>
                
                {/* Favorite Button */}
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg hover:bg-white transition"
                >
                  <FaHeart className={`${isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'}`} />
                </button>
              </div>
              
              {/* Thumbnail Images */}
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    className={`h-24 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index 
                        ? 'border-amber-600 ring-2 ring-amber-200' 
                        : 'border-gray-200 hover:border-amber-400'
                    }`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column - Product Info */}
            <div className="md:w-1/2 p-8 border-l border-gray-100">
              {/* Product Header */}
              <div className="mb-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2">{product.name}</h1>
                    <div className="flex items-center space-x-2 mb-4">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <FaStar 
                            key={i} 
                            className={`text-lg ${
                              i < Math.floor(product.rating) ? "text-amber-400 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-gray-500">({product.reviews} reviews)</span>
                      <span className="text-green-600 font-medium">In Stock</span>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-amber-600">
                    <FaShareAlt size={20} />
                  </button>
                </div>
                
                {/* Price */}
                <div className="flex items-center space-x-3 mb-6">
                  <span className="text-4xl font-bold text-gray-900">${totalPrice.toFixed(2)}</span>
                  {product.originalPrice && (
                    <>
                      <span className="text-xl text-gray-400 line-through">{product.originalPrice}</span>
                      <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm font-semibold">
                        Save ${parseInt(product.originalPrice.replace(/[^0-9]/g, '')) - totalPrice}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Color Selection */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Select Color</h3>
                <div className="flex flex-wrap gap-3">
                  {colorOptions.map(color => (
                    <button
                      key={color.id}
                      onClick={() => handleColorSelect(color.id)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-all ${
                        selectedColor === color.id 
                          ? 'border-amber-600 bg-amber-50' 
                          : 'border-gray-200 hover:border-amber-400'
                      }`}
                    >
                      <div 
                        className="w-6 h-6 rounded-full border"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span className="text-gray-700">{color.name}</span>
                      {selectedColor === color.id && (
                        <FaCheck className="text-amber-600" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Select Size</h3>
                <div className="grid grid-cols-3 gap-3">
                  {sizeOptions.map(size => (
                    <button
                      key={size.id}
                      onClick={() => {
                        // Deselect other sizes first
                        sizeOptions.forEach(s => {
                          if (s.id !== size.id) {
                            setSelectedOptions(prev => ({ ...prev, [s.id]: false }));
                          }
                        });
                        handleOptionToggle(size.id);
                      }}
                      className={`p-4 rounded-xl border-2 transition-all text-left ${
                        selectedOptions[size.id] 
                          ? 'border-amber-600 bg-amber-50' 
                          : 'border-gray-200 hover:border-amber-400'
                      }`}
                    >
                      <div className="font-semibold text-gray-900 mb-1">{size.name}</div>
                      <div className="text-sm text-gray-600 mb-2">{size.dimensions}</div>
                      <div className="text-amber-600 font-semibold">
                        {size.price > 0 ? `+$${size.price}` : 'Included'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Fabric Selection */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Select Fabric</h3>
                <div className="space-y-3">
                  {fabricOptions.map(fabric => (
                    <div key={fabric.id} className="border rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <label className="flex items-center space-x-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedOptions[fabric.id] || false}
                            onChange={() => handleOptionToggle(fabric.id)}
                            className="h-5 w-5 text-amber-600 rounded border-gray-300 focus:ring-amber-500"
                          />
                          <span className="font-medium text-gray-900">{fabric.name}</span>
                        </label>
                        <span className="text-amber-600 font-semibold">+${fabric.price}</span>
                      </div>
                      
                      {selectedOptions[fabric.id] && (
                        <div className="ml-8 mt-2">
                          <div className="flex items-center space-x-3">
                            <span className="text-sm text-gray-600">Quantity:</span>
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => handleQuantityChange(fabric.id, (quantities[fabric.id] || 1) - 1)}
                                className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
                                disabled={quantities[fabric.id] <= 1}
                              >
                                -
                              </button>
                              <span className="w-8 text-center font-medium">
                                {quantities[fabric.id] || 1}
                              </span>
                              <button
                                onClick={() => handleQuantityChange(fabric.id, (quantities[fabric.id] || 1) + 1)}
                                className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
                                disabled={quantities[fabric.id] >= 10}
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
                <div className="space-y-2">
                  {product.features?.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3 text-gray-700">
                      <FaCheck className="text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 mb-8">
                <button
                  onClick={() => setShowModal(true)}
                  className="flex-1 bg-amber-600 text-white py-4 rounded-xl hover:bg-amber-700 transition font-semibold text-lg flex items-center justify-center space-x-2"
                >
                  <FaShoppingCart />
                  <span>Add to Cart - ${totalPrice.toFixed(2)}</span>
                </button>
                <button className="px-6 py-4 border-2 border-amber-600 text-amber-600 rounded-xl hover:bg-amber-50 transition font-semibold">
                  Save for Later
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <FaTruck className="text-amber-600 text-xl mx-auto mb-2" />
                  <div className="text-sm font-semibold">Free Shipping</div>
                  <div className="text-xs text-gray-500">Over $499</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <FaShieldAlt className="text-amber-600 text-xl mx-auto mb-2" />
                  <div className="text-sm font-semibold">5-Year Warranty</div>
                  <div className="text-xs text-gray-500">Quality Guarantee</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <FaLeaf className="text-amber-600 text-xl mx-auto mb-2" />
                  <div className="text-sm font-semibold">Eco-Friendly</div>
                  <div className="text-xs text-gray-500">Sustainable</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Product Details Tabs */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex">
              {['Description', 'Specifications', 'Reviews', 'Size Guide'].map((tab) => (
                <button
                  key={tab}
                  className="px-8 py-4 font-semibold text-gray-600 hover:text-amber-700 border-b-2 border-transparent hover:border-amber-600"
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>
          <div className="p-8">
            {/* Description */}
            <div>
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">Product Description</h3>
              <p className="text-gray-600 mb-6">{product.description}</p>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Materials & Care</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Solid wood frame with reinforced joinery</li>
                    <li>• High-density foam cushioning</li>
                    <li>• Removable, machine-washable covers</li>
                    <li>• Spot clean with mild detergent</li>
                    <li>• Avoid direct sunlight exposure</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Specifications</h4>
                  <dl className="space-y-2">
                    {Object.entries(product.specifications || {}).map(([key, value]) => (
                      <div key={key} className="flex justify-between border-b border-gray-100 pb-2">
                        <dt className="text-gray-600">{key}:</dt>
                        <dd className="font-medium text-gray-900">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <SizeGuideModal />
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-serif font-bold text-gray-900">You May Also Like</h2>
            <button 
              onClick={() => navigate('/shop')}
              className="text-amber-600 hover:text-amber-700 font-semibold flex items-center"
            >
              View All <FaChevronRight className="ml-2" />
            </button>
          </div>
          <ProductSlider />
        </div>
      </div>

      {/* Checkout Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif font-bold text-gray-900">Complete Your Order</h2>
                <button 
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Order Summary */}
              <div className="bg-amber-50 rounded-xl p-6 mb-6">
                <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Product:</span>
                    <span className="font-medium">{product.name}</span>
                  </div>
                  {selectedColor && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Color:</span>
                      <span className="font-medium">
                        {colorOptions.find(c => c.id === selectedColor)?.name}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Price:</span>
                    <span className="text-2xl font-bold text-amber-700">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg ${formErrors.name ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-amber-500 focus:border-transparent`}
                      placeholder="John Smith"
                    />
                    {formErrors.name && <p className="mt-1 text-sm text-red-500">{formErrors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg ${formErrors.email ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-amber-500 focus:border-transparent`}
                      placeholder="john@example.com"
                    />
                    {formErrors.email && <p className="mt-1 text-sm text-red-500">{formErrors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg ${formErrors.phone ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-amber-500 focus:border-transparent`}
                      placeholder="(123) 456-7890"
                    />
                    {formErrors.phone && <p className="mt-1 text-sm text-red-500">{formErrors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address *</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg ${formErrors.address ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-amber-500 focus:border-transparent`}
                      placeholder="123 Main St, New York, NY"
                    />
                    {formErrors.address && <p className="mt-1 text-sm text-red-500">{formErrors.address}</p>}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tax/VAT Number (Optional)</label>
                  <input
                    type="text"
                    name="taxNumber"
                    value={formData.taxNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="GB123456789"
                  />
                </div>

                {/* Payment Methods */}
                <div className="mb-8">
                  <h4 className="font-semibold text-gray-900 mb-3">Payment Method</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <button type="button" className="border-2 border-gray-200 rounded-lg p-3 hover:border-amber-500">
                      <div className="text-center">
                        <div className="font-semibold">Credit Card</div>
                      </div>
                    </button>
                    <button type="button" className="border-2 border-gray-200 rounded-lg p-3 hover:border-amber-500">
                      <div className="text-center">
                        <div className="font-semibold">PayPal</div>
                      </div>
                    </button>
                    <button type="button" className="border-2 border-gray-200 rounded-lg p-3 hover:border-amber-500">
                      <div className="text-center">
                        <div className="font-semibold">Bank Transfer</div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
                  >
                    Continue Shopping
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 font-semibold disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <div className="w-5 h-5 border-t-2 border-b-2 border-white rounded-full animate-spin mr-2"></div>
                        Processing...
                      </span>
                    ) : (
                      `Complete Order - $${totalPrice.toFixed(2)}`
                    )}
                  </button>
                </div>

                <p className="text-center text-sm text-gray-500 mt-6">
                  By completing your order, you agree to our Terms & Conditions
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;