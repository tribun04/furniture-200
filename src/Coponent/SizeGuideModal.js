import React, { useState, useEffect } from "react";

const SizeGuideModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    // Close modal if clicked outside
    const handleOutsideClick = (e) => {
      if (e.target.id === "modal-overlay") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }

    // Clean up the event listener on component unmount
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="modal-overlay"
      className="fixed inset-0 flex items-center justify-center bg-transparent bg-opacity-20 z-50"
    >
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg relative">
        <button
          className="absolute top-3 right-4 text-3xl text-gray-600 hover:text-gray-800 focus:outline-none"
          onClick={onClose}
          aria-label="Close Modal"
        >
          &times;
        </button>
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Size Guide</h3>

        <div className="mb-4">
          <img
            src="https://lebs-home.com/wp-content/uploads/2022/03/sizeguide.jpg"
            alt="Size Guide"
            className="w-full h-auto rounded-md"
          />
        </div>

        <div>
          <h4 className="font-semibold text-lg mb-2">Sofas</h4>
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-gray-300 px-2 py-1">Size</th>
                <th className="border border-gray-300 px-2 py-1">XS</th>
                <th className="border border-gray-300 px-2 py-1">S</th>
                <th className="border border-gray-300 px-2 py-1">M</th>
                <th className="border border-gray-300 px-2 py-1">L</th>
                <th className="border border-gray-300 px-2 py-1">XL</th>
                <th className="border border-gray-300 px-2 py-1">XXL</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-2 py-1">Height</td>
                <td className="border border-gray-300 px-2 py-1">88</td>
                <td className="border border-gray-300 px-2 py-1">89</td>
                <td className="border border-gray-300 px-2 py-1">90</td>
                <td className="border border-gray-300 px-2 py-1">91</td>
                <td className="border border-gray-300 px-2 py-1">92</td>
                <td className="border border-gray-300 px-2 py-1">93</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-2 py-1">Width</td>
                <td className="border border-gray-300 px-2 py-1">55</td>
                <td className="border border-gray-300 px-2 py-1">56</td>
                <td className="border border-gray-300 px-2 py-1">58</td>
                <td className="border border-gray-300 px-2 py-1">59</td>
                <td className="border border-gray-300 px-2 py-1">62</td>
                <td className="border border-gray-300 px-2 py-1">65</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Main component to trigger modal
const App = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <div className="App">
      <button onClick={openModal} className=" text-brandColor p-2 rounded">
        Open Size Guide
      </button>
      <SizeGuideModal isOpen={isOpen} onClose={closeModal} />
    </div>
  );
};

export default App;
