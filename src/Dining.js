import React, { useState, useEffect } from "react";
import { FaUtensils, FaSort, FaUsers } from "react-icons/fa";
import ProductCard from "./Coponent/Productcard";

const Dining = () => {
  const [sortBy, setSortBy] = useState("featured");
  const [products, setProducts] = useState([]);

  // Load and filter products by category
  useEffect(() => {
    fetch("/addproducts.json") // fetch from public folder
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((p) => p.category === "Dining");
        setProducts(filtered);
      })
      .catch((err) => console.error("Error loading products:", err));
  }, []);

  // Sort products dynamically
  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "seating":
        return (a.seats || 0) - (b.seats || 0);
      default:
        return a.id - b.id; // featured / default
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-purple-900 to-purple-800 text-white py-12">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 flex items-center">
            <FaUtensils className="mr-4" /> Dining Room Furniture
          </h1>
          <p className="text-lg text-purple-100 max-w-2xl">
            Gather around our beautiful dining sets.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <span className="font-medium">🍽️ Complete sets up to 40% off</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <FaUsers className="inline mr-2" />
              <span>Seating for 2-12 people</span>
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
              <span className="font-bold">{products.length}</span>
              <span className="text-gray-600"> dining products</span>
            </div>

            <div className="flex items-center">
              <FaSort className="text-gray-500 mr-2" />
              <select
                className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="seating">Seating Capacity</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dining;
