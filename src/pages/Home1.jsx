import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import StatsSection from '../components/StatsSection';
import USPSection from '../components/USPSection';
import ExploreGrid from '../components/ExploreGrid';
import CampusGallery from '../components/CampusGallery';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';
import NewsGrid from '../components/NewsGrid';
import PrincipalMessage from '../components/PrincipalMessage';
import AcademicsSection from '../components/AcademicsSection';
import WhoWeAre from '../components/WhoWeAre';
import MissionSection from '../components/MissionSection';



const Home1 = () => {
  return (
    <div className="w-full min-h-screen bg-light">

      {/* Header fixed top pe */}
      <Header />

      {/* Main Content - HeroSection sabse pehle */}
      <main>
        {/* HeroSection - Full width and height */}
        <div className="relative w-full">
          <HeroSection />
        </div>

        {/* Rest of sections with proper spacing */}
        <div className="w-full bg-light">
          <USPSection />
          <ExploreGrid />
          <MissionSection />
          <CampusGallery />
          <AcademicsSection />
          <CTASection />
          <NewsGrid />
          <PrincipalMessage />
          <Testimonials />
          <WhoWeAre />
          <StatsSection />
        </div>
      </main>

      {/* Footer - Bottom pe */}
      <Footer />

    </div>
  );
};

export default Home1;