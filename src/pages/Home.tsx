// pages/Home.tsx
import React from 'react';
import HeroSection from '../components/HeroSection';
import AnnouncementBar from '../components/AnnouncementBar';
import LiveStream from '../components/LiveStream';
import AboutSection from '../components/AboutSection';
import ProgramsCarousel from '../components/ProgramsCarousel';
import EventsSection from '../components/EventsSection';


const Home: React.FC = () => {
  return (
    <div className="pt-20">
      <AnnouncementBar />
      <HeroSection />
      <LiveStream />
      <AboutSection />
      <ProgramsCarousel />
      <EventsSection />
    </div>
  );
};

export default Home;