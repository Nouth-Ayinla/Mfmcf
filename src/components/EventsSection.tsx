// components/EventsSection.tsx
import React, { useState } from 'react';

interface Event {
  id: number;
  day: string;
  month: string;
  title: string;
  time: string;
  location: string;
  description: string;
}

const EventsSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const events: Event[] = [
    {
      id: 1,
      day: "25",
      month: "Jun",
      title: "WORD FEAST",
      time: "9:00 AM - 3:00 PM",
      location: "Church Grounds",
      description: "Word Feast is a special event dedicated to deepening our understanding of the Word of God through teachings, discussions, and prayer."
    },
    {
      id: 2,
      day: "11",
      month: "July",
      title: "Community Outreach Day",
      time: "10:00 AM - 2:00 PM",
      location: "Hope Orphanage",
      description: "Serving meals to the homeless and sharing God's love"
    },
    {
      id: 3,
      day: "15",
      month: "Aug",
      title: "Youth Conference",
      time: "6:00 PM - 9:00 PM",
      location: "Main Auditorium",
      description: "A special gathering for young people to grow in faith and fellowship with inspiring speakers and worship."
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % events.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + events.length) % events.length);
  };

  const EventCard: React.FC<{ event: Event }> = ({ event }) => (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col md:flex-row transition-transform hover:-translate-y-1">
      <div className="bg-purple-700 text-white p-6 flex flex-col items-center justify-center md:w-24">
        <span className="text-3xl font-bold">{event.day}</span>
        <span className="text-sm uppercase tracking-wider">{event.month}</span>
      </div>
      
      <div className="p-6 flex-1">
        <h3 className="text-xl font-semibold text-purple-800 mb-2">{event.title}</h3>
        <div className="flex flex-wrap gap-4 text-gray-600 mb-3">
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            {event.time}
          </span>
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            {event.location}
          </span>
        </div>
        <p className="text-gray-700 mb-4">{event.description}</p>
        <button className="bg-purple-700 hover:bg-purple-800 text-white font-semibold py-2 px-4 rounded-full text-sm transition-colors">
          {event.id === 1 ? 'Register Now' : event.id === 2 ? 'Volunteer' : 'Learn More'}
        </button>
      </div>
    </div>
  );

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-purple-800 mb-4">Upcoming Events</h2>
          <p className="text-gray-600 mb-4">Join us for fellowship</p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-purple-400 mx-auto rounded"></div>
        </div>
        
        {/* Mobile Carousel */}
        <div className="block md:hidden">
          <div className="relative overflow-hidden">
            <div 
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {events.map((event) => (
                <div key={event.id} className="w-full flex-shrink-0 px-2">
                  <EventCard event={event} />
                </div>
              ))}
            </div>
            
            {/* Navigation Arrows - Positioned outside the card */}
            {events.length > 1 && (
              <>
                <button 
                  className="absolute -left-2 top-1/2 transform -translate-y-1/2 bg-white hover:bg-purple-50 text-purple-700 p-1.5 rounded-full shadow-md border border-gray-200 transition-colors z-10"
                  onClick={prevSlide}
                  disabled={events.length <= 1}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                  </svg>
                </button>
                
                <button 
                  className="absolute -right-2 top-1/2 transform -translate-y-1/2 bg-white hover:bg-purple-50 text-purple-700 p-1.5 rounded-full shadow-md border border-gray-200 transition-colors z-10"
                  onClick={nextSlide}
                  disabled={events.length <= 1}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
              </>
            )}
          </div>
          
          {/* Dot Indicators */}
          {events.length > 1 && (
            <div className="flex justify-center mt-6 space-x-2">
              {events.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-purple-600' : 'bg-gray-300'
                  }`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          )}
          
          {/* Mobile Counter */}
          {events.length > 1 && (
            <div className="text-center mt-2 text-sm text-gray-600">
              {currentSlide + 1} / {events.length}
            </div>
          )}
        </div>

        {/* Desktop Stacked Layout */}
        <div className="hidden md:block max-w-3xl mx-auto space-y-6">
          {events.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;