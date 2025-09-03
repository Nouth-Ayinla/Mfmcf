// pages/Leadership.tsx
import React, { useState, useEffect } from 'react';

interface Leader {
  id: number;
  name: string;
  position: string;
  image: string;
}

const Leadership: React.FC = () => {
  const [currentLeaderSet, setCurrentLeaderSet] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  const leaders: Leader[] = [
    {
      id: 1,
      name: "DR D.K OLUKOYA",
      position: "General Overseer",
      image: "/assets/General.jpg"
    },
    {
      id: 2,
      name: "Pastor Ayeni Stephen",
      position: "President",
      image: "/assets/president.jpg"
    },
    {
      id: 3,
      name: "Pastor Stephen Udoka",
      position: "Vice President",
      image: "/assets/vice-president.jpg"
    },
    {
      id: 4,
      name: "Pastor Fagbamila Oluwagbemiga",
      position: "Prayer Coordinator",
      image: "/assets/prayer-coordinator.jpg"
    },
    {
      id: 5,
      name: "Pastor Kayode Anointed",
      position: "General Secretary",
      image: "/assets/secretary.jpg"
    },
    {
      id: 6,
      name: "Pastor Ogunsimide Olamilekan",
      position: "Brother Coordinator",
      image: "/assets/bro-coordinator.jpg"
    },
    {
      id: 7,
      name: "Pastor Odanye Oluwatobiloba",
      position: "Sister Coordinator",
      image: "/assets/sis-coordinator.jpg"
    },
    {
      id: 8,
      name: "Pastor Dada MaryJane",
      position: "Treasurer",
      image: "/assets/treasurer.jpg"
    }
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1200) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalSets = Math.ceil(leaders.length / cardsPerView);

  const nextSet = () => {
    if (currentLeaderSet < totalSets - 1) {
      setCurrentLeaderSet(currentLeaderSet + 1);
    }
  };

  const prevSet = () => {
    if (currentLeaderSet > 0) {
      setCurrentLeaderSet(currentLeaderSet - 1);
    }
  };

  const goToSet = (index: number) => {
    setCurrentLeaderSet(index);
  };

  return (
    <div className="pt-24 pb-16 bg-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-purple-800 mb-4">Our Leadership</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-purple-400 mx-auto rounded"></div>
        </div>

        <div className="relative overflow-hidden max-w-6xl mx-auto">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentLeaderSet * 100}%)` }}
          >
            {leaders.map(leader => (
              <div 
                key={leader.id} 
                className="w-full flex-shrink-0 p-4"
                style={{ width: `${100 / cardsPerView}%` }}
              >
                <div className="bg-white rounded-xl shadow-md overflow-hidden h-full">
                  <div 
                    className="h-64 bg-cover bg-center"
                    style={{ backgroundImage: `url(${leader.image})` }}
                  ></div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-semibold text-purple-800 mb-1">{leader.name}</h3>
                    <p className="text-gray-600">{leader.position}</p>
                    <div className="flex justify-center space-x-4 mt-4">
                      <a href="#" className="text-purple-700 hover:text-purple-900 transition-colors">
                        <i className="fab fa-facebook-f"></i>
                      </a>
                      <a href="#" className="text-purple-700 hover:text-purple-900 transition-colors">
                        <i className="fab fa-twitter"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={prevSet}
            disabled={currentLeaderSet === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <i className="fas fa-chevron-left text-purple-700"></i>
          </button>

          <button 
            onClick={nextSet}
            disabled={currentLeaderSet === totalSets - 1}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <i className="fas fa-chevron-right text-purple-700"></i>
          </button>
        </div>

        <div className="flex justify-center space-x-2 mt-8">
          {Array.from({ length: totalSets }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSet(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentLeaderSet ? 'bg-purple-700' : 'bg-purple-300'
              }`}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Leadership;