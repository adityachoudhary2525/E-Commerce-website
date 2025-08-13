import React, { useState, useEffect } from "react";

const Home = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Sample carousel items - using the same image for all
  const carouselItems = [
    {
      id: 1,
      title: "New Season Arrivals",
      description: "Discover our latest collection of trendy and stylish products for the new season.",
      image: "./assets/cover1.png"
    },
    {
      id: 2,
      title: "Exclusive Offers",
      description: "Explore our exclusive deals and special discounts on selected items.",
      image: "./assets/cover3.png"
    },
    {
      id: 3,
      title: "Premium Collection",
      description: "Check out our premium collection of high-quality products designed for your comfort.",
      image: "./assets/cover4.png"
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => 
        prevIndex === carouselItems.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  // Handle manual navigation
  const goToSlide = (index) => {
    setActiveIndex(index);
  };

  const goToPrevSlide = () => {
    setActiveIndex((prevIndex) => 
      prevIndex === 0 ? carouselItems.length - 1 : prevIndex - 1
    );
  };

  const goToNextSlide = () => {
    setActiveIndex((prevIndex) => 
      prevIndex === carouselItems.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="hero-carousel position-relative">
      <div className="carousel-inner">
        {carouselItems.map((item, index) => (
          <div 
            key={item.id} 
            className={`carousel-item ${index === activeIndex ? 'active opacity-100' : 'opacity-0'}`}
            style={{ 
              position: index === activeIndex ? 'relative' : 'absolute', 
              top: 0, 
              left: 0, 
              width: '100%',
              transition: 'opacity 0.8s ease-in-out'
            }}
          >
            <div className="card bg-dark text-white border-0">
              <img
                className="card-img img-fluid"
                src={item.image}
                alt={`Slide ${index + 1}`}
                style={{ 
                  height: '80vh', 
                  objectFit: 'cover',
                  filter: 'brightness(0.8)'
                }}
              />
              <div className="card-img-overlay d-flex align-items-center">
                <div className="container">
                  <div className="row">
                    <div className="col-md-8 col-lg-6">
                      <div className="bg-dark bg-opacity-50 p-4 rounded">
                        <h2 className="card-title display-4 fw-bold text-white mb-3">{item.title}</h2>
                        <p className="card-text fs-5 d-none d-sm-block text-white">
                          {item.description}
                        </p>
                        <button className="btn btn-light btn-lg mt-3">Shop Now</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Carousel Controls */}
      <button 
        className="carousel-control-prev" 
        onClick={goToPrevSlide}
        style={{ zIndex: 10 }}
      >
        <span className="carousel-control-prev-icon bg-dark p-3 rounded-circle" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button 
        className="carousel-control-next" 
        onClick={goToNextSlide}
        style={{ zIndex: 10 }}
      >
        <span className="carousel-control-next-icon bg-dark p-3 rounded-circle" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>

      {/* Carousel Indicators */}
      <div className="carousel-indicators position-absolute bottom-0 mb-4" style={{ zIndex: 10 }}>
        {carouselItems.map((_, index) => (
          <button
            key={index}
            type="button"
            className={`rounded-circle mx-2 ${index === activeIndex ? 'bg-light' : 'bg-secondary'}`}
            style={{ width: '12px', height: '12px', border: 'none' }}
            onClick={() => goToSlide(index)}
            aria-label={`Slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Home;