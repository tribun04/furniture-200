import { useState } from "react";
import { 
  Search, 
  ChevronRight, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  FileText,
  HeadphonesIcon,
  Truck,
  Shield,
  RefreshCw,
  HelpCircle
} from "lucide-react";
import "react-phone-number-input/style.css";
import "./index.css";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // In a real app, you would send this to your backend
    console.log({ name, email, phoneNumber, subject, message });
    
    // Show success message
    setFormSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormSubmitted(false);
      setName("");
      setEmail("");
      setPhoneNumber("");
      setSubject("");
      setMessage("");
    }, 3000);
  };

  const faqs = [
    { 
      question: "What is your delivery timeframe?", 
      answer: "Standard delivery takes 5-7 business days. Express delivery is available in 2-3 business days for an additional fee. All deliveries include assembly service.",
      category: "Shipping"
    },
    { 
      question: "Do you offer assembly services?", 
      answer: "Yes, all our furniture comes with professional assembly service included in the delivery. Our team will set up your furniture in the room of your choice.",
      category: "Services"
    },
    { 
      question: "What is your return policy?", 
      answer: "We offer a 30-day return policy. Furniture must be in original condition, and a restocking fee may apply. Custom items cannot be returned.",
      category: "Returns"
    },
    { 
      question: "Do you provide warranty on furniture?", 
      answer: "All our furniture comes with a 5-year structural warranty and 2-year fabric warranty. Warranty details are provided with your purchase documentation.",
      category: "Warranty"
    },
    { 
      question: "Can I customize furniture pieces?", 
      answer: "Yes, we offer customization options for fabrics, finishes, and dimensions on select furniture pieces. Contact our design team for custom orders.",
      category: "Customization"
    },
    { 
      question: "Do you have a showroom I can visit?", 
      answer: "Yes, we have showrooms in New York, Los Angeles, and Chicago. Visit our Locations page for addresses and hours.",
      category: "Showroom"
    },
    { 
      question: "How do I care for my furniture?", 
      answer: "We provide specific care instructions for each material. Generally, use mild soap and water for cleaning, avoid direct sunlight, and use coasters for drinks.",
      category: "Care"
    },
    { 
      question: "Do you offer interior design consultations?", 
      answer: "Yes, we offer complimentary 30-minute design consultations in-store or virtually. Book a consultation through our website or by calling our design team.",
      category: "Services"
    },
  ];

  const [search, setSearch] = useState("");
  const [selectedMenuItem, setSelectedMenuItem] = useState("contact");
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Shipping", "Services", "Returns", "Warranty", "Customization", "Showroom", "Care"];

  const filteredFAQs = faqs.filter((faq) => {
    const matchesSearch = faq.question.toLowerCase().includes(search.toLowerCase()) || 
                         faq.answer.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  const renderContent = () => {
    switch (selectedMenuItem) {
      case "contact":
        return (
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="mb-10">
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
                Get in Touch
              </h2>
              <p className="text-gray-600 text-lg">
                Have questions or need assistance? Our team is here to help you create the perfect space.
              </p>
            </div>

            {formSubmitted && (
              <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-2xl">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-green-800">Message Sent Successfully!</h3>
                    <p className="text-green-600">We'll get back to you within 24 hours.</p>
                  </div>
                </div>
              </div>
            )}

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Contact Info Cards */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-amber-50 p-6 rounded-2xl">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mr-4">
                      <Phone className="text-amber-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Call Us</h3>
                      <p className="text-gray-600">Mon-Fri, 9AM-6PM EST</p>
                    </div>
                  </div>
                  <a href="tel:+18001234567" className="text-2xl font-bold text-gray-900 hover:text-amber-700 transition">
                    (800) 123-4567
                  </a>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mr-4">
                      <Mail className="text-gray-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Email Us</h3>
                      <p className="text-gray-600">Response within 24 hours</p>
                    </div>
                  </div>
                  <a href="mailto:info@bomorefurniture.com" className="text-lg font-medium text-gray-900 hover:text-amber-700 transition">
                    info@bomorefurniture.com
                  </a>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mr-4">
                      <MapPin className="text-gray-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Visit Showroom</h3>
                      <p className="text-gray-600">Open Monday-Saturday</p>
                    </div>
                  </div>
                  <p className="text-gray-700">
                    2644 Design District<br />
                    New York, NY 10001
                  </p>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="(123) 456-7890"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Subject *
                      </label>
                      <select
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      >
                        <option value="">Select a subject</option>
                        <option value="sales">Sales Inquiry</option>
                        <option value="design">Design Consultation</option>
                        <option value="support">Customer Support</option>
                        <option value="order">Order Status</option>
                        <option value="returns">Returns & Exchanges</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Your Message *
                    </label>
                    <textarea
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows="6"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                      placeholder="Tell us about your project or question..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full md:w-auto px-8 py-4 bg-amber-700 text-white rounded-full hover:bg-amber-800 transition font-semibold text-lg"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        );
      case "policies":
        return (
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-8">
              Our Policies
            </h2>
            
            <div className="space-y-8">
              <div className="border-l-4 border-amber-600 pl-6 py-2">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">Shipping & Delivery</h3>
                <p className="text-gray-600">
                  Free standard shipping on orders over $499. Delivery takes 5-7 business days. 
                  Express delivery available for an additional fee.
                </p>
              </div>

              <div className="border-l-4 border-amber-600 pl-6 py-2">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">Returns & Exchanges</h3>
                <p className="text-gray-600">
                  30-day return policy. Items must be in original condition. Custom furniture cannot be returned.
                  Refunds processed within 7-10 business days.
                </p>
              </div>

              <div className="border-l-4 border-amber-600 pl-6 py-2">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">Warranty</h3>
                <p className="text-gray-600">
                  5-year structural warranty on all furniture. 2-year fabric warranty. 
                  Contact us for warranty claims and service.
                </p>
              </div>

              <div className="border-l-4 border-amber-600 pl-6 py-2">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">Privacy Policy</h3>
                <p className="text-gray-600">
                  We value your privacy. We collect only necessary information and never sell your data.
                  Read our full privacy policy for detailed information.
                </p>
              </div>
            </div>
          </div>
        );
      case "faq":
      default:
        return (
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="mb-10">
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600 text-lg">
                Find answers to common questions about our furniture, services, and policies.
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative mb-8">
              <Search className="absolute left-4 top-4 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search for answers..."
                className="w-full border border-gray-300 rounded-full pl-12 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-3 mb-8">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-amber-700 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* FAQ List */}
            <div className="space-y-4">
              {filteredFAQs.length > 0 ? (
                filteredFAQs.map((faq, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-xl hover:border-amber-300 transition-colors"
                  >
                    <button
                      className="w-full p-6 text-left flex justify-between items-center"
                      onClick={() => toggleFAQ(index)}
                    >
                      <div className="flex-1">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-4">
                            {faq.category === "Shipping" && <Truck size={16} className="text-amber-600" />}
                            {faq.category === "Services" && <HeadphonesIcon size={16} className="text-amber-600" />}
                            {faq.category === "Returns" && <RefreshCw size={16} className="text-amber-600" />}
                            {faq.category === "Warranty" && <Shield size={16} className="text-amber-600" />}
                            {faq.category === "Customization" && <HelpCircle size={16} className="text-amber-600" />}
                          </div>
                          <span className="font-semibold text-gray-900 text-lg">{faq.question}</span>
                        </div>
                        {expandedFAQ === index && (
                          <p className="mt-4 text-gray-600 pl-12">{faq.answer}</p>
                        )}
                      </div>
                      <ChevronRight
                        size={20}
                        className={`text-gray-400 transition-transform flex-shrink-0 ${
                          expandedFAQ === index ? "rotate-90" : ""
                        }`}
                      />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <HelpCircle size={48} className="text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">No results found</h3>
                  <p className="text-gray-500">Try a different search term or browse all categories</p>
                </div>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white py-12">
      <div className="container mx-auto px-6">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-4">
            How Can We Help?
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our dedicated team is ready to assist you with any questions about our furniture,
            services, or your orders.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-80 flex-shrink-0">
            <div className="bg-gradient-to-br from-amber-700 to-amber-800 rounded-2xl p-8 shadow-lg">
              <div className="space-y-6">
                <div
                  className={`flex items-center space-x-4 p-4 rounded-xl cursor-pointer transition-colors ${
                    selectedMenuItem === "contact"
                      ? "bg-white text-amber-800"
                      : "text-amber-100 hover:bg-amber-600"
                  }`}
                  onClick={() => setSelectedMenuItem("contact")}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    selectedMenuItem === "contact" ? "bg-amber-100" : "bg-amber-600"
                  }`}>
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-lg">Contact Us</div>
                    <div className="text-sm opacity-90">Get personalized assistance</div>
                  </div>
                </div>

                <div
                  className={`flex items-center space-x-4 p-4 rounded-xl cursor-pointer transition-colors ${
                    selectedMenuItem === "faq"
                      ? "bg-white text-amber-800"
                      : "text-amber-100 hover:bg-amber-600"
                  }`}
                  onClick={() => setSelectedMenuItem("faq")}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    selectedMenuItem === "faq" ? "bg-amber-100" : "bg-amber-600"
                  }`}>
                    <HelpCircle size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-lg">FAQ Center</div>
                    <div className="text-sm opacity-90">Find quick answers</div>
                  </div>
                </div>

                <div
                  className={`flex items-center space-x-4 p-4 rounded-xl cursor-pointer transition-colors ${
                    selectedMenuItem === "policies"
                      ? "bg-white text-amber-800"
                      : "text-amber-100 hover:bg-amber-600"
                  }`}
                  onClick={() => setSelectedMenuItem("policies")}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    selectedMenuItem === "policies" ? "bg-amber-100" : "bg-amber-600"
                  }`}>
                    <FileText size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-lg">Our Policies</div>
                    <div className="text-sm opacity-90">Shipping, returns & more</div>
                  </div>
                </div>
              </div>

              {/* Support Hours */}
              <div className="mt-8 pt-8 border-t border-amber-600">
                <div className="flex items-center text-amber-100 mb-4">
                  <Clock size={20} className="mr-3" />
                  <div>
                    <div className="font-semibold">Support Hours</div>
                    <div className="text-sm">Mon-Fri: 9AM-6PM EST</div>
                  </div>
                </div>
                <div className="text-amber-100 text-sm">
                  For urgent matters outside business hours, email us and we'll respond first thing next business day.
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;