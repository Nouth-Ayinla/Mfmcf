// components/ProgramsCarousel.tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { JSX } from 'react/jsx-runtime';

interface Program {
  id: number;
  title: string;
  description: string;
  icon: JSX.Element;
  bgImage: string;
  schedule: string;
}

const ProgramsCarousel: React.FC = () => {
  const [currentProgram, setCurrentProgram] = useState(0);
  
  const programs: Program[] = [
    {
      id: 1,
      title: "Prayer Academy",
      description: "Intensive prayer sessions teaching spiritual warfare and intercession",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      ),
      bgImage: "/assets/prayer-photo.jpg",
      schedule: "Every Thursday, 6:00 PM"
    },
    {
      id: 2,
      title: "Academic Excellence",
      description: "Tutorial sessions and study groups for outstanding performance",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      bgImage: "/assets/academic-photo.jpg",
      schedule: "Every Wednesday, 4:00 PM"
    },
    {
      id: 3,
      title: "Davidic Praise",
      description: "Worship team leading heartfelt praise and worship",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bgImage: "/assets/davidic-praise.jpg",
      schedule: "Sundays, 8:00 AM"
    },
    {
      id: 4,
      title: "Community Outreach",
      description: "Evangelism and social responsibility programs",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
        </svg>
      ),
      bgImage: "/assets/outreach-photo.jpg",
      schedule: "Monthly, Various Locations"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProgram((prev) => (prev + 1) % programs.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [programs.length]);

  const nextProgram = () => {
    setCurrentProgram((prev) => (prev + 1) % programs.length);
  };

  const prevProgram = () => {
    setCurrentProgram((prev) => (prev - 1 + programs.length) % programs.length);
  };

  const goToProgram = (index: number) => {
    setCurrentProgram(index);
  };

  // Fallback background colors in case images don't load
  const fallbackBgColors = [
    'bg-purple-600',
    'bg-blue-600',
    'bg-red-600',
    'bg-green-600'
  ];

  return (
    <section className="py-16 bg-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-purple-800 mb-4">Our Programs</h2>
          <p className="text-gray-600 mb-4">Spiritual and academic development</p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-purple-400 mx-auto rounded"></div>
        </div>
        </div>

        {/* Carousel View for Featured Program */}
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-xl shadow-xl">
            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentProgram * 100}%)` }}>
              {programs.map((program, index) => (
                <div 
                  key={program.id} 
                  className={`w-full flex-shrink-0 relative min-h-80 md:min-h-96 ${fallbackBgColors[index]}`}
                  style={{ backgroundImage: `url(${program.bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                >
                  <div className="absolute inset-0 bg-purple-800/70"></div>
                  <div className="relative z-10 text-white p-8 flex flex-col items-center justify-center h-full text-center">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-6 backdrop-blur-sm border-2 border-white/30">
                      {program.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{program.title}</h3>
                    <p className="text-lg max-w-md mb-4">{program.description}</p>
                    <div className="flex items-center text-sm font-medium">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {program.schedule}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2 z-20">
              {programs.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToProgram(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentProgram ? 'bg-white' : 'bg-white/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            
            <button 
              onClick={prevProgram}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 text-white p-2 rounded-full backdrop-blur-sm hover:bg-white/30 transition-colors z-20"
              aria-label="Previous slide"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button 
              onClick={nextProgram}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 text-white p-2 rounded-full backdrop-blur-sm hover:bg-white/30 transition-colors z-20"
              aria-label="Next slide"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link 
            to="/programs" 
            className="bg-purple-700 hover:bg-purple-800 text-white font-semibold py-3 px-8 rounded-full transition-colors inline-block"
          >
            View All Programs
          </Link>
        
      </div>
    </section>
  );
};

export default ProgramsCarousel;