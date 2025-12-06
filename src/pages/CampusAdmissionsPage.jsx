import React from 'react';
import HeroSection from '../components/admissions/HeroSection';
import Stats from '../components/admissions/Stats';
import HowToApply from '../components/admissions/HowToApply';
import EntryCriteria from '../components/admissions/EntryCriteria';
import KeyDates from '../components/admissions/KeyDates';
import ActionSection from '../components/admissions/ActionSection';
import '../App.css';
import Footer from '../components/Footer';
import Header from '../components/Header';

const CampusAdmissionsPage = () => {
  return (
    <div className="min-h-screen bg-primary text-light font-body">
      <Header/>
      <HeroSection />
      <Stats />
      <HowToApply />
      <EntryCriteria />
      <KeyDates />
      <ActionSection />
      <Footer />
    </div>
  );
};

export default CampusAdmissionsPage;