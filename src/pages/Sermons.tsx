// pages/Sermons.tsx
import React, { useState } from 'react';

interface Sermon {
  id: number;
  title: string;
  preacher: string;
  date: string;
  duration: string;
  thumbnail: string;
  telegramLink: string;
}

const Sermons: React.FC = () => {
  const [sermons] = useState<Sermon[]>([
    {
      id: 1,
      title: "Mountains",
      preacher: "Pastor Ayeni Stephen",
      date: "June 6, 2025",
      duration: "53:31",
      thumbnail: "/assets/sermon1.jpg",
      telegramLink: "https://t.me/mfmcffuta/798"
    },
    {
      id: 2,
      title: "Discipleship",
      preacher: "Pastor Stephen Udoka",
      date: "March 25, 2025",
      duration: "1:10:00",
      thumbnail: "/assets/sermon2.jpg",
      telegramLink: "https://t.me/mfmcffuta/784"
    },
    {
      id: 3,
      title: "Revival Hour",
      preacher: "Pastor Fagbamila Oluwagbemiga",
      date: "June 29, 2025",
      duration: "42:30",
      thumbnail: "/assets/sermon3.jpg",
      telegramLink: "https://t.me/mfmcffuta/790"
    },
  ]);

  return (
    <div className="pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-purple-800 mb-4">Sermons</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Access our collection of inspiring messages and teachings from our services and events.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sermons.map(sermon => (
            <div key={sermon.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img 
                  src={sermon.thumbnail} 
                  alt={sermon.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-purple-700 text-white px-2 py-1 rounded text-sm">
                  {sermon.duration}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{sermon.title}</h3>
                <p className="text-purple-600 mb-1">{sermon.preacher}</p>
                <p className="text-gray-500 text-sm mb-4">{sermon.date}</p>
                <a 
                  href={sermon.telegramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-purple-700 text-white rounded-md hover:bg-purple-800 transition-colors"
                >
                  <span>Listen on Telegram</span>
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">For more sermons and updates, join our Telegram channel</p>
          <a 
            href="https://t.me/mfmcffuta"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-purple-700 text-white rounded-md hover:bg-purple-800 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.14.141-.259.259-.374.261l.213-3.053 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.136-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
            </svg>
            <span>Join MFMCF FUTA Telegram</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Sermons;