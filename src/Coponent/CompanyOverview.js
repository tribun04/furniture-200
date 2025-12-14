import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

export default function ProductGrid() {
  return (
    <div className="max-w-[1600px] mx-auto w-full mb-8 px-4 sm:px-6">
      {/* Title */}
      <h1 className="text-2xl sm:text-3xl font-bold mt-6 mb-6 text-brandColor">Featured Products</h1>

      {/* Main Container */}
      <div className="flex flex-col lg:flex-row items-center gap-4 sm:gap-5 w-full h-auto lg:h-[650px]">
        {/* Large Image - Full width on mobile, 1/2 on desktop */}
        <div className="relative w-full lg:w-1/2 h-[300px] sm:h-[400px] lg:h-full overflow-hidden group">
          <img
            src="https://depot.qodeinteractive.com/wp-content/uploads/2017/01/h1-product-2.jpg"
            alt="Figurines collection display"
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/30 flex items-end p-4 sm:p-6 transition-opacity duration-300 group-hover:bg-black/50">
            <div className="text-white">
              <h2 className="text-lg sm:text-xl font-bold flex items-center gap-1">
                <FaArrowRight className="text-sm sm:text-base" /> 
                <a href="#" className="hover:underline">Exclusive Figurines</a>
              </h2>
              <p className="text-xs sm:text-sm">Limited Collection</p>
            </div>
          </div>
        </div>

        {/* Two Smaller Images Stacked - Full width on mobile, 1/2 on desktop */}
        <div className="flex flex-col gap-4 sm:gap-5 w-full lg:w-1/2 h-auto lg:h-full">
          {/* First Small Image */}
          <div className="relative w-full h-[200px] sm:h-[250px] lg:h-[325px] overflow-hidden group">
            <img
              src="https://depot.qodeinteractive.com/wp-content/uploads/2017/01/h1-product-2.jpg"
              alt="Decorative home set"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/30 flex items-end p-3 sm:p-4 transition-opacity duration-300 group-hover:bg-black/50">
              <div className="text-white">
                <h2 className="text-base sm:text-lg font-bold flex items-center gap-1">
                  <FaArrowRight className="text-xs sm:text-sm" /> 
                  <a href="#" className="hover:underline">Decorative Set</a>
                </h2>
                <p className="text-xs">Perfect for Home Styling</p>
              </div>
            </div>
          </div>

          {/* Second Small Image */}
          <div className="relative w-full h-[200px] sm:h-[250px] lg:h-[325px] overflow-hidden group">
            <img
              src="https://depot.qodeinteractive.com/wp-content/uploads/2017/01/h1-product-2.jpg"
              alt="Handmade decorative items"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/30 flex items-end p-3 sm:p-4 transition-opacity duration-300 group-hover:bg-black/50">
              <div className="text-white">
                <h2 className="text-base sm:text-lg font-bold flex items-center gap-1">
                  <FaArrowRight className="text-xs sm:text-sm" /> 
                  <a href="#" className="hover:underline">Handmade Collection</a>
                </h2>
                <p className="text-xs">Unique & Elegant</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}