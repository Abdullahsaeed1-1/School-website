import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/campus/HeroSection';
import FacilitiesOverview from '../components/campus/FacilitiesOverview';
import CampusMap from '../components/campus/CampusMap';
import PhotoGallery from '../components/campus/PhotoGallery';
import SafetySection from '../components/campus/SafetySection';
import VirtualTour from '../components/campus/VirtualTour';
import Footer from '../components/Footer';

const CampusPage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-light to-white">
            <Header />
            <HeroSection />
            <FacilitiesOverview />
            <CampusMap />
            <PhotoGallery />
            <SafetySection />
            <VirtualTour />
            <Footer/>
        </div>
    );
};

export default CampusPage;