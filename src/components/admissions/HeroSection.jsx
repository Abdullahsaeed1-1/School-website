import React, { useState, useEffect } from 'react';
import { MapPin, Calendar, Building, Users, Award, GraduationCap } from 'lucide-react';

const HeroSection = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const customAnimations = `
    @keyframes campus-float {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      25% { transform: translateY(-20px) rotate(2deg); }
      50% { transform: translateY(-10px) rotate(-1deg); }
      75% { transform: translateY(-15px) rotate(1deg); }
    }
    @keyframes title-glow {
      0%, 100% { 
        text-shadow: 0 0 10px rgba(212, 175, 55, 0.5), 
                     0 0 20px rgba(212, 175, 55, 0.3); 
      }
      50% { 
        text-shadow: 0 0 20px rgba(212, 175, 55, 0.8), 
                     0 0 40px rgba(212, 175, 55, 0.5),
                     0 0 60px rgba(212, 175, 55, 0.3); 
      }
    }
    @keyframes shimmer-border {
      0% { border-color: rgba(212, 175, 55, 0.3); }
      50% { border-color: rgba(212, 175, 55, 0.7); }
      100% { border-color: rgba(212, 175, 55, 0.3); }
    }
    @keyframes fade-in-stagger {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    
    .animate-campus-float { animation: campus-float 6s ease-in-out infinite; }
    .animate-title-glow { animation: title-glow 3s ease-in-out infinite alternate; }
    .animate-shimmer-border { animation: shimmer-border 2s ease-in-out infinite; }
    .animate-fade-in-stagger { animation: fade-in-stagger 0.8s ease-out forwards; }
    
    .animation-delay-100 { animation-delay: 100ms; }
    .animation-delay-200 { animation-delay: 200ms; }
    .animation-delay-300 { animation-delay: 300ms; }
    .animation-delay-500 { animation-delay: 500ms; }
  `;

  return (
    <>
      <style>{customAnimations}</style>
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-gray-900 to-primary py-20 px-4 md:px-8">
        {/* Animated Background Elements */}
        <div className="absolute top-10 left-10 w-24 h-24 bg-secondary/10 rounded-full animate-float"></div>
        <div className="absolute bottom-32 right-10 w-36 h-36 bg-accent/10 rounded-full animate-float animation-delay-500"></div>
        <div className="absolute top-1/3 left-1/4 w-16 h-16 bg-secondary/5 rounded-full animate-float animation-delay-300"></div>
        
        {/* Floating Campus Icons */}
        <div className="absolute top-20 right-20 animate-campus-float">
          <Building className="w-12 h-12 text-secondary/30" />
        </div>
        <div className="absolute bottom-40 left-20 animate-campus-float animation-delay-200">
          <GraduationCap className="w-10 h-10 text-accent/30" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className={`transition-all duration-1000 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            
            {/* Main Title with Glow Effect */}
            <div className="text-center mb-12">
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl mb-6">
                <span className="block text-light animate-fade-in-stagger">
                  CAMPUS & FACILITIES
                </span>
                <span className="block text-secondary mt-4 animate-title-glow">
                  Premier School
                </span>
              </h1>
              
              <p className="font-subheading text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 animate-fade-in-stagger animation-delay-300">
                A world-class learning environment designed for excellence
              </p>
            </div>

            {/* Campus Info Card with Animations */}
            <div className="max-w-3xl mx-auto bg-primary/90 backdrop-blur-lg border border-secondary/30 rounded-2xl p-8 shadow-2xl animate-scale-in relative overflow-hidden group">
              {/* Animated Border */}
              <div className="absolute inset-0 rounded-2xl animate-shimmer-border border-2 pointer-events-none"></div>
              
              {/* Shimmer Overlay */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000">
                <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-secondary/10 to-transparent skew-x-12"></div>
              </div>

              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between mb-8">
                  <div className="flex items-center space-x-6 mb-6 md:mb-0">
                    <div className="relative">
                      <div className="p-4 bg-secondary/20 rounded-full group-hover:animate-ping-slow transition-all duration-500">
                        <MapPin className="w-8 h-8 text-secondary" />
                      </div>
                      <div className="absolute -inset-4 bg-secondary/10 rounded-full animate-pulse-slow"></div>
                    </div>
                    <div>
                      <h3 className="font-heading text-3xl text-secondary mb-2 animate-fade-in-stagger">
                        Premier Campus, Islamabad
                      </h3>
                      <div className="flex flex-wrap items-center gap-6 mt-3">
                        <div className="flex items-center text-gray-300 animate-fade-in-stagger animation-delay-100">
                          <Building className="w-5 h-5 mr-2 text-accent animate-pulse" />
                          <span className="font-semibold">25+ Acres</span>
                        </div>
                        <div className="flex items-center text-gray-300 animate-fade-in-stagger animation-delay-200">
                          <Calendar className="w-5 h-5 mr-2 text-accent animate-pulse animation-delay-300" />
                          <span className="font-semibold">Est. 1995</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Animated Spinner */}
                  <div className="hidden md:block relative">
                    <div className="w-20 h-20 border-4 border-transparent border-t-secondary rounded-full animate-spin-slow"></div>
                    <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-b-accent rounded-full animate-spin-slow animation-delay-500"></div>
                    <div className="absolute inset-4 w-12 h-12 border-2 border-accent/30 rounded-full animate-spin-slow animation-delay-300"></div>
                  </div>
                </div>

                {/* Campus Highlights */}
                <div className="grid md:grid-cols-2 gap-8 pt-8 border-t border-secondary/20">
                  <div className="space-y-4">
                    {[
                      { icon: <Users className="w-6 h-6 text-accent" />, text: "3,000+ Students", stat: "Active Enrollment" },
                      { icon: <GraduationCap className="w-6 h-6 text-accent" />, text: "200+ Faculty", stat: "Certified Teachers" }
                    ].map((item, idx) => (
                      <div 
                        key={idx} 
                        className="flex items-center p-4 bg-primary/50 rounded-xl hover:bg-secondary/10 transition-all duration-300 group animate-fade-in-stagger"
                        style={{animationDelay: `${idx * 200}ms`}}
                      >
                        <div className="p-3 bg-accent/10 rounded-lg mr-4 group-hover:scale-110 transition-transform">
                          {item.icon}
                        </div>
                        <div>
                          <div className="text-xl font-semibold">{item.text}</div>
                          <div className="text-sm text-gray-400">{item.stat}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { icon: <Award className="w-6 h-6 text-accent" />, text: "98% Pass Rate", stat: "Board Examinations" },
                      { icon: <Building className="w-6 h-6 text-accent" />, text: "50+ Classrooms", stat: "Smart Class Tech" }
                    ].map((item, idx) => (
                      <div 
                        key={idx} 
                        className="flex items-center p-4 bg-primary/50 rounded-xl hover:bg-secondary/10 transition-all duration-300 group animate-fade-in-stagger"
                        style={{animationDelay: `${idx * 200 + 400}ms`}}
                      >
                        <div className="p-3 bg-accent/10 rounded-lg mr-4 group-hover:scale-110 transition-transform">
                          {item.icon}
                        </div>
                        <div>
                          <div className="text-xl font-semibold">{item.text}</div>
                          <div className="text-sm text-gray-400">{item.stat}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Campus Description */}
                <div className="mt-8 p-6 bg-gradient-to-r from-secondary/5 to-accent/5 rounded-xl border border-secondary/20 animate-fade-in-up">
                  <p className="text-gray-300 text-center italic">
                    "Spread over 25 acres in the heart of Islamabad, our campus provides state-of-the-art facilities, 
                    lush green spaces, and modern infrastructure to nurture young minds in a conducive learning environment."
                  </p>
                </div>
              </div>
            </div>

            {/* Admission Call-to-Action */}
            <div className="text-center mt-12 animate-fade-in-up animation-delay-700">
              <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-secondary to-yellow-500 text-primary font-bold text-lg rounded-full hover:from-yellow-500 hover:to-secondary transition-all duration-300 animate-pulse-slow cursor-pointer group">
                <span>Start Your Admission Journey Today</span>
                <div className="ml-4 group-hover:translate-x-2 transition-transform">
                  <div className="w-6 h-6 border-2 border-primary rounded-full border-t-transparent animate-spin-slow"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;