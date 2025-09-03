// components/AnnouncementBar.tsx
import React from 'react';

const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-purple-700 to-indigo-800 text-white py-3 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="overflow-hidden">
          <div className="animate-marquee flex whitespace-nowrap">
            <div className="flex items-center space-x-8 pr-8">
              <span className="font-bold bg-white/20 px-3 py-1 rounded-lg">LATEST:</span>
              <span>September Power Must Change Hands - Saturday 7AM at Eagles Main Auditorium •</span>
              <span>Registration open for Bible Study Conference •</span>
              <span>Follow us on Instagram @mfmcffutachapter •</span>
              <span>New members orientation this Sunday after service •</span>
              <span>September Power Must Change Hands - Saturday 7AM at Eagles Main Auditorium •</span>
              <span>Registration open for Bible Study Conference •</span>
              <span>Follow us on Instagram @mfmcffutachapter •</span>
              <span>New members orientation this Sunday after service</span>
            </div>
            {/* Duplicate for seamless looping */}
            <div className="flex items-center space-x-8 pr-8">
              <span className="font-bold bg-white/20 px-3 py-1 rounded-lg">LATEST:</span>
              <span>September Power Must Change Hands - Saturday 7AM at Eagles Main Auditorium •</span>
              <span>Registration open for Bible Study Conference •</span>
              <span>Follow us on Instagram @mfmcffutachapter •</span>
              <span>New members orientation this Sunday after service •</span>
              <span>September Power Must Change Hands - Saturday 7AM at Eagles Main Auditorium •</span>
              <span>Registration open for Bible Study Conference •</span>
              <span>Follow us on Instagram @mfmcffutachapter •</span>
              <span>New members orientation this Sunday after service</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;