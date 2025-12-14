import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { MdChair, MdLocalShipping, MdPayment } from 'react-icons/md';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Trust Badges Section */}
      <div className="bg-amber-900">
        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <MdLocalShipping className="text-3xl mb-3" />
              <h4 className="font-semibold mb-1">Free Shipping</h4>
              <p className="text-sm text-amber-100">On orders over $499</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <MdPayment className="text-3xl mb-3" />
              <h4 className="font-semibold mb-1">Secure Payment</h4>
              <p className="text-sm text-amber-100">100% secure transactions</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <MdChair className="text-3xl mb-3" />
              <h4 className="font-semibold mb-1">Quality Guarantee</h4>
              <p className="text-sm text-amber-100">5-year warranty on all products</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            <a href="/" className="inline-block mb-6">
              <img
                src="https://bomore-furniture.com/wp-content/uploads/2024/12/White-Logo-1.png"
                width={220}
                alt="Bomore Furniture"
                className="hover:opacity-90 transition-opacity"
              />
            </a>
            <p className="text-gray-300 mb-6">
              Crafting elegance, comfort, and quality in every piece. We transform houses into homes with premium furniture that lasts generations.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-amber-700 transition flex items-center justify-center"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-amber-700 transition flex items-center justify-center"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-amber-700 transition flex items-center justify-center"
              >
                <FaPinterestP />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-amber-700 transition flex items-center justify-center"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-amber-700">Shop By Room</h3>
            <ul className="space-y-3">
              {['Living Room', 'Bedroom', 'Dining Room', 'Home Office', 'Outdoor', 'Kids Room'].map((room) => (
                <li key={room}>
                  <a
                    href={`/${room.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-300 hover:text-amber-400 transition flex items-center"
                  >
                    <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                    {room}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-amber-700">Customer Service</h3>
            <ul className="space-y-3">
              {['Track Order', 'Shipping Policy', 'Returns & Exchanges', 'Warranty', 'FAQs', 'Size Guide'].map((service) => (
                <li key={service}>
                  <a
                    href={`/${service.toLowerCase().replace(/[ &]/g, '-')}`}
                    className="text-gray-300 hover:text-amber-400 transition flex items-center"
                  >
                    <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-amber-700">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <FaMapMarkerAlt className="text-amber-500 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <p className="font-medium">Showroom Address</p>
                  <p className="text-gray-300 text-sm">123 Design District,</p>
                  <p className="text-gray-300 text-sm">New York, NY 10001</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <FaPhone className="text-amber-500 mr-3" />
                <div>
                  <p className="font-medium">Phone</p>
                  <a href="tel:+18001234567" className="text-gray-300 hover:text-amber-400 transition">
                    (800) 123-4567
                  </a>
                </div>
              </div>
              
              <div className="flex items-center">
                <FaEnvelope className="text-amber-500 mr-3" />
                <div>
                  <p className="font-medium">Email</p>
                  <a href="mailto:info@bomorefurniture.com" className="text-gray-300 hover:text-amber-400 transition">
                    info@bomorefurniture.com
                  </a>
                </div>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="mt-8">
              <h4 className="font-medium mb-3">Join Our Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-l-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-amber-500"
                />
                <button className="bg-amber-700 hover:bg-amber-800 px-4 py-2 rounded-r-lg transition">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <p className="text-gray-400 mb-2">We Accept</p>
              <div className="flex space-x-4">
                {['visa', 'mastercard', 'amex', 'paypal', 'apple-pay'].map((method) => (
                  <div key={method} className="w-12 h-8 bg-gray-800 rounded flex items-center justify-center">
                    <span className="text-xs font-semibold">{method}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-gray-400 mb-2">Secure & Trusted</p>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-500 rounded-full"></div>
                <span className="text-sm">SSL Encrypted</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-950 py-6">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} Bomore Furniture. All rights reserved.
            </div>
            
            <div className="flex space-x-6">
              <a href="/privacy-policy" className="text-gray-400 hover:text-white transition text-sm">
                Privacy Policy
              </a>
              <a href="/terms-of-service" className="text-gray-400 hover:text-white transition text-sm">
                Terms of Service
              </a>
              <a href="/sitemap" className="text-gray-400 hover:text-white transition text-sm">
                Sitemap
              </a>
              <a href="/accessibility" className="text-gray-400 hover:text-white transition text-sm">
                Accessibility
              </a>
            </div>
          </div>
          
          {/* Additional Info */}
          <div className="mt-4 text-center text-gray-500 text-xs">
            <p>Prices and specifications subject to change without notice. Not responsible for typographical errors.</p>
            <p className="mt-1">Bomore Furniture is a registered trademark. All other trademarks are property of their respective owners.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;