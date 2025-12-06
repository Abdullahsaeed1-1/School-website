import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/images/logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Get active link from current path
  const activeLink = location.pathname;

  // Scroll effect for transparent to navy blue
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Navigation items with all your pages
  const navItems = [
    { path: "/home1", label: "Home", icon: "🏠", page: "Home1" },
    // { path: "/home1", label: "Home Alternative", icon: "🏡", page: "Home1" },
    { path: "/aboutpage", label: "About Us", icon: "🎓", page: "AboutPage" },
    { path: "/campuspage", label: "Campus", icon: "🏫", page: "CampusPage" },
    { path: "/academicspage", label: "Academics", icon: "📚" ,page:'AcademicsPage'},
    { path: "/campusadmissionspage", label: "Admissions", icon: "📝", page: "CampusAdmissionsPage" },
    { path: "/contact", label: "Contact", icon: "📞" },
  ];
  return (
    <>
      <style>{`
        /* Custom animations for header */
        @keyframes underlineExpand {
          from { width: 0; }
          to { width: 100%; }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .active-underline {
          position: relative;
        }
        
        .active-underline::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, #D4AF37, #FFD700);
          animation: underlineExpand 0.3s ease-out;
          border-radius: 2px;
          box-shadow: 0 2px 8px rgba(212, 175, 55, 0.5);
        }
        
        /* Mobile menu animations */
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .mobile-item {
          animation: slideInRight 0.3s ease-out forwards;
        }
        
        /* Logo pulse animation */
        @keyframes logoPulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.4);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(212, 175, 55, 0);
          }
        }
        
        .logo-pulse {
          animation: logoPulse 2s infinite;
        }
      `}</style>

      {/* Main Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          isScrolled 
            ? 'bg-primary shadow-2xl backdrop-blur-md' 
            : 'bg-transparent'
        } ${isMenuOpen ? 'bg-primary' : ''}`}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            {/* Logo with Animation - ALWAYS VISIBLE */}
            <Link
              to="/"
              className="flex items-center space-x-2 sm:space-x-3 group relative z-20 min-w-0 flex-1 md:flex-initial"
              onClick={closeMenu}
            >
              <div className="relative flex-shrink-0">
                {/* Logo Glow Effect - Top par transparent, scrolled par color */}
                <div className={`absolute inset-0 rounded-full transition-all duration-700 ${
                  isScrolled 
                    ? 'bg-secondary/20' 
                    : 'bg-transparent'
                } ${activeLink === '/' ? 'logo-pulse' : ''}`}></div>

                <img
                  src={logo}
                  alt="Ali Public School Logo"
                  className={`relative transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 ${
                    isScrolled 
                      ? 'h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-auto' 
                      : 'h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-auto'
                  }`}
                />
              </div>

              {/* School Name - Top par white, scrolled par bhi white */}
              <div className="min-w-0 flex-1">
                <h1 className={`font-heading font-bold tracking-wide transition-all duration-300 group-hover:text-secondary truncate ${
                  isScrolled 
                    ? 'text-white text-sm sm:text-base md:text-lg' 
                    : 'text-white text-base sm:text-lg md:text-xl'
                }`}>
                  ALI PUBLIC SCHOOL
                </h1>
                <div className="flex items-center space-x-1 sm:space-x-2 mt-0.5">
                  <div className={`h-0.5 sm:h-1 transition-all duration-500 ${
                    isScrolled 
                      ? 'w-4 sm:w-6 bg-secondary' 
                      : 'w-3 sm:w-8 bg-white'
                  }`}></div>
                  <p className={`font-subheading font-semibold whitespace-nowrap ${
                    isScrolled 
                      ? 'text-secondary text-xs' 
                      : 'text-white text-sm sm:text-base'
                  }`}>
                    Premier Campus
                  </p>
                  <div className={`h-0.5 sm:h-1 transition-all duration-500 ${
                    isScrolled 
                      ? 'w-4 sm:w-6 bg-secondary' 
                      : 'w-3 sm:w-8 bg-white'
                  }`}></div>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation with Hover Effects - Hidden on Mobile */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 xl:space-x-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className={`relative px-3 py-2 lg:px-4 lg:py-3 group ${activeLink === item.path ? 'active-underline' : ''}`}
                >
                  {/* Hover Background - Top par transparent, scrolled par color */}
                  <div className={`absolute inset-0 transition-transform duration-500 origin-center rounded-lg ${
                    isScrolled 
                      ? 'bg-gradient-to-r from-transparent via-secondary/10 to-transparent scale-x-0 group-hover:scale-x-100' 
                      : 'bg-white/10 scale-x-0 group-hover:scale-x-100'
                  }`}></div>

                  {/* Text with Gradient - Top par white, scrolled par bhi white */}
                  <span className={`relative font-subheading font-semibold text-xs lg:text-sm tracking-wide transition-all duration-300 ${
                    activeLink === item.path
                      ? isScrolled 
                        ? 'text-secondary drop-shadow-lg' 
                        : 'text-white drop-shadow-lg'
                      : isScrolled 
                        ? 'text-white group-hover:text-secondary' 
                        : 'text-white group-hover:text-secondary'
                  }`}>
                    {item.label}
                  </span>

                  {/* Active Indicator */}
                  <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 transition-all duration-500 ${
                    activeLink === item.path
                      ? 'w-2/3 bg-gradient-to-r from-secondary to-yellow-300'
                      : 'w-0 bg-gradient-to-r from-secondary to-transparent group-hover:w-2/3'
                  }`}></div>
                </Link>
              ))}

              {/* Admissions Button with 3D Effect */}
              <Link
                to="/admissions"
                onClick={closeMenu}
                className={`relative ml-2 lg:ml-4 group ${activeLink === '/admissions' ? 'active-underline' : ''}`}
              >
                <div className="relative">
                  {/* 3D Shadow Effect - Top par light, scrolled par dark */}
                  <div className={`absolute inset-0 rounded-lg lg:rounded-xl translate-y-1 lg:translate-y-2 group-hover:translate-y-2 lg:group-hover:translate-y-3 transition-transform duration-300 blur-sm ${
                    isScrolled 
                      ? 'bg-yellow-600' 
                      : 'bg-yellow-400'
                  }`}></div>

                  {/* Main Button */}
                  <div className={`relative bg-gradient-to-r from-secondary to-yellow-500 text-gray-900 font-subheading font-bold py-2 px-4 lg:py-3 lg:px-8 rounded-lg lg:rounded-xl shadow-lg lg:shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:rotate-1 ${
                    activeLink === '/admissions' ? 'ring-2 ring-white ring-opacity-50' : ''
                  }`}>
                    <span className="relative z-10 text-xs lg:text-sm">Admissions</span>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 overflow-hidden rounded-lg lg:rounded-xl">
                      <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-1000"></div>
                    </div>
                  </div>
                </div>
              </Link>
            </nav>

            {/* Mobile Hamburger Button - ONLY ON MOBILE */}
            <button
              className="md:hidden relative w-10 h-10 sm:w-12 sm:h-12 flex flex-col items-center justify-center group z-50 ml-2"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {/* Outer Ring Animation - Top par white, scrolled par secondary */}
              <div className={`absolute inset-0 rounded-full border transition-all duration-500 ${
                isMenuOpen
                  ? 'border-secondary scale-110'
                  : isScrolled
                    ? 'border-white/30 group-hover:border-secondary'
                    : 'border-white group-hover:border-secondary'
              }`}></div>

              {/* Animated Hamburger Lines - Top par white, scrolled par white */}
              <div className="relative w-6 h-6 flex flex-col justify-center items-center">
                {/* Top Line */}
                <div
                  className={`w-5 h-0.5 rounded-full transition-all duration-500 origin-center ${
                    isMenuOpen
                      ? "rotate-45 translate-y-0 bg-secondary"
                      : isScrolled
                        ? "-translate-y-1 bg-white group-hover:bg-secondary"
                        : "-translate-y-1 bg-white group-hover:bg-secondary"
                  }`}
                ></div>

                {/* Middle Line */}
                <div
                  className={`w-5 h-0.5 rounded-full transition-all duration-300 mt-1 ${
                    isMenuOpen
                      ? "opacity-0 scale-0"
                      : isScrolled
                        ? "bg-white group-hover:bg-secondary"
                        : "bg-white group-hover:bg-secondary"
                  }`}
                ></div>

                {/* Bottom Line */}
                <div
                  className={`w-5 h-0.5 rounded-full transition-all duration-500 origin-center mt-1 ${
                    isMenuOpen
                      ? "-rotate-45 -translate-y-0.5 bg-secondary"
                      : isScrolled
                        ? "translate-y-1 bg-white group-hover:bg-secondary"
                        : "translate-y-1 bg-white group-hover:bg-secondary"
                  }`}
                ></div>
              </div>

              {/* Menu Text */}
              <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-secondary font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {isMenuOpen ? 'CLOSE' : 'MENU'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown - Slide from Top */}
        <div
          className={`md:hidden absolute top-full left-0 right-0 overflow-hidden transition-all duration-500 ease-out ${
            isMenuOpen
              ? 'max-h-[80vh] opacity-100 visible shadow-2xl'
              : 'max-h-0 opacity-0 invisible'
          }`}
          style={{
            background: 'linear-gradient(135deg, #0A192F 0%, #0c2041 100%)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div className="container mx-auto px-4 py-6">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item, index) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className={`mobile-item flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 transform ${
                    activeLink === item.path
                      ? 'bg-gradient-to-r from-secondary/20 to-yellow-500/20 border-l-4 border-secondary'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  {/* Icon */}
                  <span className={`text-xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12 ${
                    activeLink === item.path ? 'text-secondary' : 'text-white'
                  }`}>
                    {item.icon}
                  </span>

                  {/* Text */}
                  <span className={`flex-1 font-subheading font-bold transition-all duration-300 ${
                    activeLink === item.path
                      ? 'text-secondary text-lg'
                      : 'text-white group-hover:text-secondary'
                  }`}>
                    {item.label}
                    {activeLink === item.path && (
                      <span className="ml-2 text-xs bg-secondary/20 px-2 py-1 rounded">Active</span>
                    )}
                  </span>

                  {/* Active Indicator */}
                  {activeLink === item.path && (
                    <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
                  )}

                  {/* Arrow Indicator */}
                  <span className="text-secondary opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:translate-x-2">
                    →
                  </span>
                </Link>
              ))}

              {/* Mobile CTA Button */}
              <div className="pt-4">
                <Link
                  to="/admissions"
                  onClick={closeMenu}
                  className="block w-full bg-gradient-to-r from-secondary to-yellow-500 text-gray-900 font-bold py-4 px-6 rounded-xl text-center shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.02] active:scale-95"
                >
                  <span className="relative z-10">Apply Now</span>
                </Link>
              </div>
            </nav>

            {/* Mobile Menu Footer */}
            <div className="pt-6 mt-6 border-t border-white/20">
              <p className="text-white/60 text-sm text-center">
                © {new Date().getFullYear()} Ali Public School
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer for content below header */}
      <div className={`h-0 md:h-0 transition-all duration-300 ${
        isScrolled ? 'h-0' : 'h-0'
      }`}></div>
    </>
  );
};

export default Header;