// components/LiveStream.tsx
import React from 'react';

const LiveStream: React.FC = () => {
  return (
    <section className="py-16 bg-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-purple-800 mb-4">
            <i className="fas fa-video mr-2 text-purple-600"></i> Live Stream
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-purple-400 mx-auto rounded"></div>
        </div>
        
        <div className="max-w-4xl mx-auto rounded-xl overflow-hidden shadow-xl">
          <div className="relative pb-[56.25%] bg-black">
            <img 
              src="/assets/live-thumbnail.jpg" 
              alt="Live Stream Thumbnail" 
              className="absolute inset-0 w-full h-full object-cover opacity-70"
            />
            <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-1 rounded-full font-bold animate-pulse">
              LIVE
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
              <h3 className="text-xl font-bold mb-2">Sunday Service Live Stream</h3>
              <p className="mb-4">Join us every Sunday at 8:00 AM</p>
              <a 
                href="http://www.youtube.com/@mfmcffuta4816" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-purple-700 hover:bg-purple-800 text-white font-semibold py-2 px-6 rounded-full transition-colors"
              >
                Watch Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveStream;