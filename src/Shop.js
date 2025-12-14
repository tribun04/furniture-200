import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/addproducts.json");
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();
        setProducts(data);
        setFilteredProducts(data);
      } catch (err) {
        setError(err.message);
        console.error("Fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filterByCategory = (category) => {
    const filtered = category === "all" 
      ? products 
      : products.filter(product => product.category === category);
    setFilteredProducts(filtered);
    setCategoryFilter(category);
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  if (isLoading) {
    return <div className="container mx-auto px-4 py-12 text-center">Loading...</div>;
  }

  if (error) {
    return <div className="container mx-auto px-4 py-12 text-center text-red-500">{error}</div>;
  }

  if (!products.length) {
    return <div className="container mx-auto px-4 py-12 text-center">No products found</div>;
  }

  const categories = ["all", ...new Set(products.map(p => p.category))];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-brandColor">Our Products</h1>
        <select
          className="border p-2 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brandColor"
          value={categoryFilter}
          onChange={(e) => filterByCategory(e.target.value)}
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map(product => (
          <motion.div
            key={product.id}
            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
            whileHover={{ scale: 1.03 }}
            onClick={() => handleProductClick(product.id)}
          >
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-64 object-cover"
              onError={(e) => e.target.src = '/placeholder-image.jpg'}
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-brandColo mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-4">{product.priceRange}</p>
              <button
                className="w-full bg-brandColor text-white px-4 py-2 rounded-md hover:bg-brandColor-dark transition-colors duration-300"
                onClick={(e) => {
                  e.stopPropagation();
                  handleProductClick(product.id);
                }}
              >
                View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Shop;