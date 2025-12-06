import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Content updated based on APS Premier Document
  const slides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1600", // Girl Writing
      title: "WELCOME TO",
      highlight: "APS PREMIER",
      subtitle: "A Modern Primary School for a New Generation with British-inspired design."
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=1600", // Outdoors
      title: "NURTURING",
      highlight: "FUTURE LEADERS",
      subtitle: "Empowering young minds with curiosity, confidence, and compassion."
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1600", // Class
      title: "PURPOSE-BUILT",
      highlight: "LEARNING",
      subtitle: "Crafted to give every child the best start in life with smart tools."
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1600", // Library
      title: "ROOTED IN",
      highlight: "EXCELLENCE",
      subtitle: "Building on 13 years of educational heritage and strong values."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-primary">

      {/* --- BACKGROUND SLIDES --- */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          {/* Image with 100vw width fix */}
          <img
            src={slide.image}
            alt={slide.highlight}
            className="w-full h-full object-cover min-w-full transform scale-105 transition-transform duration-[10000ms] ease-linear"
            style={{ 
              width: '100vw',
              minWidth: '100%',
              left: '50%',
              transform: index === currentSlide ? 'translateX(-50%) scale(1.1)' : 'translateX(-50%) scale(1.0)',
              position: 'absolute'
            }}
          />
          {/* Professional Overlay */}
          <div 
            className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-primary/30 mix-blend-multiply"
            style={{ width: '100vw' }}
          ></div>
        </div>
      ))}

      {/* --- CONTENT CONTAINER --- */}
      <div className="absolute inset-0 flex flex-col justify-center z-20">
        <div className="w-full px-6 sm:px-10 md:px-16 lg:px-24">
          <div className="w-full md:w-3/4 lg:w-2/3">
            
            {/* Tagline */}
            <p className="font-subheading text-secondary tracking-[0.25em] uppercase font-bold text-xs sm:text-sm md:text-base mb-2 animate-fade-up">
              ALI PUBLIC SCHOOL • PREMIER CAMPUS
            </p>
            <div className="h-1 w-16 bg-secondary mb-6 rounded-full"></div>

            {/* Dynamic Headlines */}
            <h1 className="font-heading text-white font-bold leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-2 animate-fade-up delay-100">
              {slides[currentSlide].title}
            </h1>
            <h2 className="font-heading text-transparent bg-clip-text bg-gradient-to-r from-secondary to-yellow-200 font-bold leading-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 animate-fade-up delay-200">
              {slides[currentSlide].highlight}
            </h2>

            {/* Subtitle */}
            <p className="font-body text-gray-100 font-light tracking-wide text-sm sm:text-lg md:text-xl max-w-xl mb-10 leading-relaxed animate-fade-up delay-300">
              {slides[currentSlide].subtitle}
            </p>

            {/* ✅ SINGLE CTA BUTTON (Updated) */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up delay-500">
                <Link to="/admissions" className="bg-secondary text-primary font-subheading font-bold py-3 px-10 rounded shadow-lg hover:bg-white hover:text-primary transition-all duration-300 transform hover:-translate-y-1 text-center">
                    Admissions 2025
                </Link>
            </div>

          </div>
        </div>
      </div>

      {/* --- SLIDE CONTROLS (Bottom Right) --- */}
      <div className="absolute bottom-8 right-8 z-30 flex items-center space-x-4 hidden sm:flex">
        {/* Previous */}
        <button 
          onClick={() => setCurrentSlide(prev => prev === 0 ? slides.length - 1 : prev - 1)}
          className="p-3 border border-white/30 hover:bg-secondary hover:border-secondary hover:text-primary text-white rounded-full transition-all duration-300"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Dots */}
        <div className="flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-300 rounded-full ${index === currentSlide ? 'bg-secondary w-8' : 'bg-white/50 hover:bg-white w-2'}`}
              style={{ height: 8 }}
            />
          ))}
        </div>

        {/* Next */}
        <button 
          onClick={() => setCurrentSlide(prev => prev === slides.length - 1 ? 0 : prev + 1)}
          className="p-3 border border-white/30 hover:bg-secondary hover:border-secondary hover:text-primary text-white rounded-full transition-all duration-300"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

    </section>
  );
};

export default HeroSection;