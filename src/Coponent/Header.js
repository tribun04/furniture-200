import { useState } from "react";
import { FaBars, FaTimes, FaUser, FaShoppingCart, FaSearch } from "react-icons/fa";
import { MdChair, MdLocalShipping } from "react-icons/md";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    { name: "Home", href: "/" },
    { name: "Living Room", href: "/living-room" },
    { name: "Bedroom", href: "/bedroom" },
    { name: "Dining", href: "/dining" },
    { name: "Office", href: "/office" },
    { name: "Outdoor", href: "/outdoor" },
    { name: "Sale", href: "/sale", highlight: true },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-[9999] bg-white shadow-sm border-b border-gray-100">
      {/* Top bar with info */}
      <div className="bg-amber-900 text-white">
        <div className="container mx-auto px-6 py-2">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <div className="flex items-center space-x-4 mb-2 md:mb-0">
              <div className="flex items-center">
                <MdLocalShipping className="mr-2" />
                <span>Free Shipping on Orders Over $499</span>
              </div>
              <div className="hidden md:flex items-center">
                <MdChair className="mr-2" />
                <span>Premium Quality Furniture</span>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <a href="/track-order" className="hover:text-amber-200 transition">
                Track Order
              </a>
              <a href="/showroom" className="hover:text-amber-200 transition">
                Visit Showroom
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <a href="/" className="text-xl font-bold text-gray-800">
              <img
                src="http://bomore-furniture.com/wp-content/uploads/2022/09/Color-Logo-1.png"
                width={200}
                height={45}
                alt="Bomore Furniture"
                className="hover:opacity-90 transition-opacity"
              />
            </a>
            <div className="hidden lg:block text-sm text-gray-500 pl-4 border-l border-gray-200">
              Crafting Comfort Since 1995
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for furniture, styles, or brands..."
                className="w-full px-4 py-2 pl-10 pr-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
            </div>
          </div>

          {/* Action Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="relative group">
              <FaUser className="text-2xl text-gray-700 hover:text-amber-700 transition" />
              <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
              <div className="absolute invisible group-hover:visible bg-white shadow-lg rounded-md p-2 mt-2 min-w-[120px] text-sm">
                <a href="/account" className="block px-3 py-2 hover:bg-gray-50">
                  My Account
                </a>
                <a href="/wishlist" className="block px-3 py-2 hover:bg-gray-50">
                  Wishlist
                </a>
              </div>
            </button>
            
            <button className="relative group">
              <FaShoppingCart className="text-2xl text-gray-700 hover:text-amber-700 transition" />
              <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
              <div className="absolute invisible group-hover:visible bg-white shadow-lg rounded-md p-2 mt-2 right-0 min-w-[200px] text-sm">
                <div className="px-3 py-2 text-gray-500">Your cart is empty</div>
              </div>
            </button>
            
            <button className="bg-amber-700 text-white px-6 py-2 rounded-full hover:bg-amber-800 transition font-medium">
              Book Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl text-gray-700 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex justify-center items-center space-x-8 py-4 mt-2 border-t border-gray-100">
          {navigationItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`font-medium hover:text-amber-700 transition duration-300 ${
                item.highlight
                  ? "text-red-600 font-semibold"
                  : "text-gray-700"
              }`}
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Mobile Search Bar */}
        <div className="mt-4 md:hidden">
          <div className="relative">
            <input
              type="text"
              placeholder="Search furniture..."
              className="w-full px-4 py-2 pl-10 pr-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-[9998]"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Sliding Mobile Menu */}
      <div
        className={`fixed top-0 right-0 w-80 h-full bg-white z-[9999] shadow-xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        <div className="p-6 h-full flex flex-col">
          {/* Mobile Menu Header */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center space-x-2">
              <FaUser className="text-xl text-gray-600" />
              <span className="font-medium">Welcome!</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <FaTimes className="text-xl" />
            </button>
          </div>

          {/* Mobile Navigation */}
          <nav className="flex-1 overflow-y-auto">
            <div className="space-y-1">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`flex items-center justify-between py-3 px-4 rounded-lg hover:bg-amber-50 transition ${
                    item.highlight
                      ? "bg-red-50 text-red-600 font-semibold"
                      : "text-gray-700"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <span>{item.name}</span>
                  {item.highlight && (
                    <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
                      SALE
                    </span>
                  )}
                </a>
              ))}
            </div>

            {/* Mobile Action Buttons */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="/account"
                  className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                >
                  <FaUser className="text-xl mb-2" />
                  <span className="text-sm">Account</span>
                </a>
                <a
                  href="/cart"
                  className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition relative"
                >
                  <FaShoppingCart className="text-xl mb-2" />
                  <span className="text-sm">Cart</span>
                  <span className="absolute top-2 right-2 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    0
                  </span>
                </a>
              </div>
              
              <button className="w-full mt-4 bg-amber-700 text-white py-3 rounded-full hover:bg-amber-800 transition font-medium">
                Book Design Consultation
              </button>
            </div>

            {/* Contact Info in Mobile Menu */}
            <div className="mt-8 text-sm text-gray-600">
              <div className="mb-2">
                <strong>Customer Service:</strong> (800) 123-4567
              </div>
              <div className="mb-2">Mon-Fri: 9AM-6PM EST</div>
              <div>Sat: 10AM-4PM EST</div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;