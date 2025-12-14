import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Shop from "./Shop";
import Header from "./Coponent/Header.js";
import Home from "./Home";
import Footer from "./Coponent/Footer";
import About from "./About";
import Contact from "./Contact";
import ProductDetail from "./ProductDetail";
import ThankYouPage from "./thank-you";

// Import all your new category pages
import LivingRoom from "./LivingRoom";
import Bedroom from "./Bedroom";
import Dining from "./Dining";
import Office from "./Office";
import Outdoor from "./Outdoor";
import Sale from "./Sale";

function App() {
  return (
    <Router>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/shop" element={<Shop />}/>
        <Route path="/about" element={<About />}/>
        <Route path="/contact" element={<Contact />}/>
        <Route path="/product/:productId" element={<ProductDetail />} />
        <Route path="/thank-you" element={<ThankYouPage />} />
        
        {/* Add all your new category routes */}
        <Route path="/living-room" element={<LivingRoom />} />
        <Route path="/bedroom" element={<Bedroom />} />
        <Route path="/dining" element={<Dining />} />
        <Route path="/office" element={<Office />} />
        <Route path="/outdoor" element={<Outdoor />} />
        <Route path="/sale" element={<Sale />} />
        
        {/* Optional: Add a 404 page for undefined routes */}
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
              <p className="text-gray-600 mb-6">The page you're looking for doesn't exist.</p>
              <a href="/" className="bg-amber-700 text-white px-6 py-3 rounded-lg hover:bg-amber-800 transition">
                Go Back Home
              </a>
            </div>
          </div>
        } />
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;