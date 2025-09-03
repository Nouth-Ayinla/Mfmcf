// components/HeroSection.tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { image: '/assets/hero1.jpg' },
    { image: '/assets/hero2.jpg' },
    { image: '/assets/hero3.jpg' },
    { image: '/assets/hero4.jpg' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="relative h-screen flex items-center justify-center">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}
      
      {/* Overlay with reduced opacity */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/40 to-purple-700/30"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Welcome to MFMCF FUTA</h1>
        <h2 className="text-2xl md:text-3xl mb-6">Davidic Generation, <em>The Psalmist of God</em></h2>
        <p className="text-xl mb-8">Raising godly students through prayer, word, and fellowship</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/about" 
            className="bg-purple-700 hover:bg-purple-800 text-white font-semibold py-3 px-6 rounded-full transition-colors"
          >
            Learn More
          </Link>
          <Link 
            to="/contact" 
            className="border-2 border-white text-white hover:bg-white hover:text-purple-800 font-semibold py-3 px-6 rounded-full transition-colors"
          >
            Visit Us
          </Link>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-8 left-0 right-0 z-10 flex justify-center items-center space-x-4">
        <button 
          onClick={() => setCurrentSlide((currentSlide - 1 + slides.length) % slides.length)}
          className="text-white p-2 rounded-full bg-black/30 hover:bg-black/50 transition-colors"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <div className="flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
        
        <button 
          onClick={() => setCurrentSlide((currentSlide + 1) % slides.length)}
          className="text-white p-2 rounded-full bg-black/30 hover:bg-black/50 transition-colors"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default HeroSection;