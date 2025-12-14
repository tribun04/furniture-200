import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import "../index.css"; // Assuming your CSS is in this file
import { Pagination } from 'swiper/modules';
import { Link } from 'react-router-dom'; // Import Link for navigation

const productsData = [
  {
    "id": 1,
    "name": "Bora Corner",
    "priceRange": "$1,460.00 – $2,010.00",
    "basePrice": 1860,
    "category": "Coffee Table",
    "images": [
      "https://lebs-home.com/wp-content/uploads/2023/04/1111111111111.jpg",
      "https://depot.qodeinteractive.com/wp-content/uploads/2017/01/h2-banner-1.jpg",
      "https://lebs-home.com/wp-content/uploads/2023/04/1111111111111.jpg"
    ],
    "description": "A comfortable and elegant corner sofa...",
    "options": [
      { "id": "opt1", "name": "3", "price": 750 },
      { "id": "opt2", "name": "2", "price": 550 },
      { "id": "opt3", "name": "1", "price": 350 },
      { "id": "corner", "name": "Corner", "price": 360 }
    ]
  },
  {
    "id": 2,
    "name": "Bora Corner",
    "priceRange": "$1,460.00 – $2,010.00",
    "basePrice": 1860,
    "category": "Coffee Table",
    "images": [
      "https://lebs-home.com/wp-content/uploads/2023/04/1111111111111.jpg",
      "https://depot.qodeinteractive.com/wp-content/uploads/2017/01/h2-banner-1.jpg",
      "https://lebs-home.com/wp-content/uploads/2023/04/1111111111111.jpg"
    ],
    "description": "A comfortable and elegant corner sofa...",
    "options": [
      { "id": "opt1", "name": "3", "price": 750 },
      { "id": "opt2", "name": "2", "price": 550 },
      { "id": "opt3", "name": "1", "price": 350 },
      { "id": "corner", "name": "Corner", "price": 360 }
    ]
  },
  {
    "id": 1,
    "name": "Bora Corner",
    "priceRange": "$1,460.00 – $2,010.00",
    "basePrice": 1860,
    "category": "Coffee Table",
    "images": [
      "https://lebs-home.com/wp-content/uploads/2023/04/1111111111111.jpg",
      "https://depot.qodeinteractive.com/wp-content/uploads/2017/01/h2-banner-1.jpg",
      "https://lebs-home.com/wp-content/uploads/2023/04/1111111111111.jpg"
    ],
    "description": "A comfortable and elegant corner sofa...",
    "options": [
      { "id": "opt1", "name": "3", "price": 750 },
      { "id": "opt2", "name": "2", "price": 550 },
      { "id": "opt3", "name": "1", "price": 350 },
      { "id": "corner", "name": "Corner", "price": 360 }
    ]
  },
  {
    "id": 3,
    "name": "Bora Corner",
    "priceRange": "$1,460.00 – $2,010.00",
    "basePrice": 1860,
    "category": "Coffee Table",
    "images": [
      "https://lebs-home.com/wp-content/uploads/2023/04/1111111111111.jpg",
      "https://depot.qodeinteractive.com/wp-content/uploads/2017/01/h2-banner-1.jpg",
      "https://lebs-home.com/wp-content/uploads/2023/04/1111111111111.jpg"
    ],
    "description": "A comfortable and elegant corner sofa...",
    "options": [
      { "id": "opt1", "name": "3", "price": 750 },
      { "id": "opt2", "name": "2", "price": 550 },
      { "id": "opt3", "name": "1", "price": 350 },
      { "id": "corner", "name": "Corner", "price": 360 }
    ]
  },
  {
    "id": 4,
    "name": "Bora Corner",
    "priceRange": "$1,460.00 – $2,010.00",
    "basePrice": 1860,
    "category": "Coffee Table",
    "images": [
      "https://lebs-home.com/wp-content/uploads/2023/04/1111111111111.jpg",
      "https://depot.qodeinteractive.com/wp-content/uploads/2017/01/h2-banner-1.jpg",
      "https://lebs-home.com/wp-content/uploads/2023/04/1111111111111.jpg"
    ],
    "description": "A comfortable and elegant corner sofa...",
    "options": [
      { "id": "opt1", "name": "3", "price": 750 },
      { "id": "opt2", "name": "2", "price": 550 },
      { "id": "opt3", "name": "1", "price": 350 },
      { "id": "corner", "name": "Corner", "price": 360 }
    ]
  },
  {
    "id": 5,
    "name": "Bora Corner",
    "priceRange": "$1,460.00 – $2,010.00",
    "basePrice": 1860,
    "category": "Coffee Table",
    "images": [
      "https://lebs-home.com/wp-content/uploads/2023/04/1111111111111.jpg",
      "https://depot.qodeinteractive.com/wp-content/uploads/2017/01/h2-banner-1.jpg",
      "https://lebs-home.com/wp-content/uploads/2023/04/1111111111111.jpg"
    ],
    "description": "A comfortable and elegant corner sofa...",
    "options": [
      { "id": "opt1", "name": "3", "price": 750 },
      { "id": "opt2", "name": "2", "price": 550 },
      { "id": "opt3", "name": "1", "price": 350 },
      { "id": "corner", "name": "Corner", "price": 360 }
    ]
  },
  {
    "id": 6,
    "name": "Bora Corner",
    "priceRange": "$1,460.00 – $2,010.00",
    "basePrice": 1860,
    "category": "Coffee Table",
    "images": [
      "https://lebs-home.com/wp-content/uploads/2023/04/1111111111111.jpg",
      "https://depot.qodeinteractive.com/wp-content/uploads/2017/01/h2-banner-1.jpg",
      "https://lebs-home.com/wp-content/uploads/2023/04/1111111111111.jpg"
    ],
    "description": "A comfortable and elegant corner sofa...",
    "options": [
      { "id": "opt1", "name": "3", "price": 750 },
      { "id": "opt2", "name": "2", "price": 550 },
      { "id": "opt3", "name": "1", "price": 350 },
      { "id": "corner", "name": "Corner", "price": 360 }
    ]
  },

  // Other products...
];

export default function App() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRandomProducts = () => {
    const shuffled = productsData.sort(() => 0.5 - Math.random()); // Randomize the array
    const selected = shuffled.slice(0, 10); // Get the first 10 products (or less if not enough)
    setProducts(selected);
  };

  useEffect(() => {
    fetchRandomProducts();
    const intervalId = setInterval(() => {
      fetchRandomProducts();
    }, 864000000); // 10 days in milliseconds

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className='mt-20'>
      {error && <p>Error: {error}</p>}

      <Swiper
        slidesPerView={3}
        spaceBetween={30}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        className="mySwiper"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <div className='mx-auto'>
              <img src={product.images[0]} alt={product.name} width="200" className='mx-auto' />
              <h3 className='text-center'>{product.name}</h3>
              <p className='text-center'>{product.priceRange}</p>
              {/* Wrap button with Link for navigation */}
              <Link to={`/product/${product.id}`} className='w-[85%] mx-auto bg-brandColor text-white flex items-center justify-center p-3 mt-4 rounded-lg text-center'>
                View Product
              </Link>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
