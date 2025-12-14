import React, { useState, useEffect } from "react";
import { FaCompass, FaStar, FaLeaf, FaPen, FaAward, FaUsers, FaCalendarAlt, FaChevronRight, FaQuoteLeft, FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";
import { MdChair, MdDesignServices, MdEco } from "react-icons/md";
import { GiWoodBeam } from "react-icons/gi";

// CraftGallery Component
const CraftGallery = ({ craftCards }) => {
  const [isHovered, setIsHovered] = useState(null);

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {craftCards.map((card, index) => (
          <div
            key={index}
            className="group relative h-[400px] overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500"
            onMouseEnter={() => setIsHovered(index)}
            onMouseLeave={() => setIsHovered(null)}
          >
            <div className="relative h-full">
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              
              {/* Icon Badge */}
              <div className="absolute top-6 left-6">
                <div className="w-16 h-16 bg-amber-700 rounded-full flex items-center justify-center text-white">
                  {card.icon}
                </div>
              </div>
              
              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform translate-y-0 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-semibold mb-3">{card.title}</h3>
                <p className="text-amber-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {card.description}
                </p>
              </div>
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-amber-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-8">
                <div className="text-center text-white">
                  <h3 className="text-2xl font-semibold mb-4">{card.title}</h3>
                  <p className="text-lg mb-6">{card.description}</p>
                  <button className="px-6 py-2 border-2 border-white text-white rounded-full hover:bg-white hover:text-amber-900 transition">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// MainComponent
function CompanyOverview() {
  const [stats, setStats] = useState({
    designs: 0,
    awards: 0,
    years: 0,
    clients: 0,
  });

  const targetStats = {
    designs: 2500,
    awards: 150,
    years: 25,
    clients: 10000,
  };

  const [currentIndex, setCurrentIndex] = useState(0);

  const craftCards = [
    {
      title: "Artisan Craftsmanship",
      description: "Meticulous attention to detail in every piece, hand-finished by master craftsmen",
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop",
      icon: <GiWoodBeam size={28} />,
      video: "/videos/craftsmanship.mp4"
    },
    {
      title: "Sustainable Materials",
      description: "Responsibly sourced wood and eco-friendly materials for a better tomorrow",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2158&auto=format&fit=crop",
      icon: <MdEco size={28} />,
      video: "/videos/sustainable.mp4"
    },
    {
      title: "Modern Design",
      description: "Contemporary aesthetics meet timeless quality in every collection",
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2070&auto=format&fit=crop",
      icon: <MdDesignServices size={28} />,
      video: "/videos/design.mp4"
    },
  ];

  const signaturePieces = [
    { name: "The Genesis Chair", image: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1992&auto=format&fit=crop" },
    { name: "Heritage Dining Table", image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2070&auto=format&fit=crop" },
    { name: "Modern Lounge Suite", image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=2070&auto=format&fit=crop" },
  ];

  const testimonials = [
    { 
      company: "Velocity Interior Design", 
      text: "We believe that collaborating with Bomore produces extraordinary projects. Their craftsmanship is unparalleled.",
      logo: "https://cdn-icons-png.flaticon.com/512/2251/2251808.png",
      rating: 5
    },
    { 
      company: "Muzica Living", 
      text: "Good job, guys. For the third time in a row, you have submitted in the shortest possible time with exceptional quality!",
      logo: "https://cdn-icons-png.flaticon.com/512/2251/2251808.png",
      rating: 5
    },
    { 
      company: "FOX HUB Studios", 
      text: "The efforts of the entire Bomore team are greatly appreciated. You all went above and beyond for our hotel project.",
      logo: "https://cdn-icons-png.flaticon.com/512/2251/2251808.png",
      rating: 5
    },
    { 
      company: "Amara Architects", 
      text: "I'm just finishing up a product specification, and the information Bomore provided was incredibly helpful and detailed.",
      logo: "https://cdn-icons-png.flaticon.com/512/2251/2251808.png",
      rating: 5
    },
    { 
      company: "Goldline Properties", 
      text: "The team worked under extremely tight deadlines to supply the materials on time and at the highest quality.",
      logo: "https://cdn-icons-png.flaticon.com/512/2251/2251808.png",
      rating: 5
    },
    { 
      company: "UTOSIA Design Group", 
      text: "This level of service is uncommon. Our project would have been jeopardized without this level of support.",
      logo: "https://cdn-icons-png.flaticon.com/512/2251/2251808.png",
      rating: 5
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => ({
        designs: prev.designs < targetStats.designs ? prev.designs + 50 : prev.designs,
        awards: prev.awards < targetStats.awards ? prev.awards + 2 : prev.awards,
        years: prev.years < targetStats.years ? prev.years + 1 : prev.years,
        clients: prev.clients < targetStats.clients ? prev.clients + 200 : prev.clients,
      }));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % signaturePieces.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-gray-50"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-medium mb-6">
              <MdChair className="mr-2" /> Since 1995
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              Crafting <span className="text-amber-700">Timeless</span> Furniture Excellence
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
              For over 25 years, we've transformed houses into homes with premium furniture that blends 
              artistry, comfort, and enduring quality.
            </p>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 to-amber-600 rounded-3xl opacity-10 blur-xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop" 
                alt="Modern Interior" 
                className="rounded-2xl shadow-2xl relative"
              />
            </div>
            <div>
              <div className="inline-flex items-center text-amber-700 font-semibold mb-4">
                <FaCompass className="mr-2" /> Our Mission
              </div>
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">
                Creating Beautiful, Functional Spaces
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                We're dedicated to crafting furniture that enhances daily life through thoughtful design, 
                superior craftsmanship, and sustainable practices. Every piece is created to inspire comfort 
                and elevate your living experience.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-4 flex-shrink-0">
                    <FaLeaf className="text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Sustainable Sourcing</h4>
                    <p className="text-gray-600">Ethically harvested materials from certified forests</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-4 flex-shrink-0">
                    <FaPen className="text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Custom Design</h4>
                    <p className="text-gray-600">Personalized solutions for your unique space</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center text-amber-700 font-semibold mb-4">
                <FaCompass className="mr-2" /> Our Philosophy
              </div>
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">
                Where Design Meets Purpose
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                We believe furniture should be more than just functional - it should tell a story, 
                evoke emotion, and stand the test of time. Our designs blend contemporary aesthetics 
                with timeless craftsmanship.
              </p>
              <button className="px-8 py-3 bg-amber-700 text-white rounded-full hover:bg-amber-800 transition font-semibold flex items-center">
                Explore Our Design Process <FaChevronRight className="ml-2" />
              </button>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 to-amber-600 rounded-3xl opacity-10 blur-xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2070&auto=format&fit=crop" 
                alt="Design Studio" 
                className="rounded-2xl shadow-2xl relative"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Craft Gallery */}
      <CraftGallery craftCards={craftCards} />

      {/* Stats Section */}
      <div className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Our Legacy in Numbers
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              25 years of excellence in furniture craftsmanship and design
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                value: stats.designs, 
                label: "Unique Designs", 
                icon: <MdDesignServices className="text-3xl" />,
                suffix: "+"
              },
              { 
                value: stats.awards, 
                label: "Design Awards", 
                icon: <FaAward className="text-3xl" />,
                suffix: "+"
              },
              { 
                value: stats.years, 
                label: "Years of Excellence", 
                icon: <FaCalendarAlt className="text-3xl" />,
                suffix: "+"
              },
              { 
                value: stats.clients, 
                label: "Satisfied Clients", 
                icon: <FaUsers className="text-3xl" />,
                suffix: "+"
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-6 text-amber-600">
                  {stat.icon}
                </div>
                <div className="text-5xl md:text-6xl font-bold text-gray-900 mb-2">
                  {stat.value.toLocaleString()}{stat.suffix}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Signature Collection */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Signature Collection
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              Iconic pieces that define our craftsmanship
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="relative h-[500px] rounded-3xl overflow-hidden">
              <img
                src={signaturePieces[currentIndex].image}
                alt={signaturePieces[currentIndex].name}
                className="w-full h-full object-cover transition-opacity duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
                <h3 className="text-4xl font-semibold mb-4">{signaturePieces[currentIndex].name}</h3>
                <p className="text-xl text-amber-200 max-w-2xl">
                  A masterpiece of design and craftsmanship, representing the pinnacle of our work
                </p>
              </div>
            </div>
            
            <div className="flex justify-center mt-8 space-x-4">
              {signaturePieces.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    currentIndex === index ? 'bg-amber-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Trusted by Design Professionals
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              What leading designers and architects say about our work
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center mb-6">
                  <img 
                    src={testimonial.logo} 
                    alt={testimonial.company}
                    className="w-12 h-12 rounded-lg mr-4"
                  />
                  <div>
                    <h3 className="font-semibold text-lg">{testimonial.company}</h3>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FaStar key={i} className="text-amber-400 text-sm" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <FaQuoteLeft className="text-amber-200 text-2xl mb-4" />
                  <p className="text-gray-700 text-lg leading-relaxed">{testimonial.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-20 bg-gradient-to-r from-amber-50 to-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
                Let's Create Something Beautiful
              </h2>
              <p className="text-gray-600 text-xl max-w-2xl mx-auto">
                Contact us to discuss your project or visit our showroom
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mr-4">
                    <FaMapMarkerAlt className="text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Visit Our Showroom</h3>
                    <p className="text-gray-600">2644 Rolu St, La Mesa, New Jersey 46463</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  Experience our furniture in person. Open Monday-Saturday, 9AM-6PM
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mr-4">
                    <FaPhone className="text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Call Us</h3>
                    <p className="text-gray-600">(0484) 3785-2736</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  Speak with our design consultants. Available 9AM-5PM EST
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mr-4">
                    <FaEnvelope className="text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Email Us</h3>
                    <p className="text-gray-600">info@bomorefurniture.com</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  Send us your inquiries. We respond within 24 hours
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <button className="px-8 py-4 bg-amber-700 text-white rounded-full hover:bg-amber-800 transition font-semibold text-lg">
                Schedule a Design Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanyOverview;