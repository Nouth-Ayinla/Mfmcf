// components/Header.tsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-purple-700 font-bold' : 'text-gray-700';
  };

  return (
    <header className="fixed w-full bg-white shadow-md z-50 py-4">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <img src="/assets/logo.png" alt="MFMCF Futa Logo" className="h-12 mr-3" />
            <div>
              <h1 className="text-xl font-bold text-purple-800">MFMCF <span className="text-purple-600">FUTA</span></h1>
              <p className="text-xs text-gray-600">Davidic Generation</p>
            </div>
          </Link>

          <nav className="hidden md:flex space-x-6">
            <Link to="/" className={`hover:text-purple-700 ${isActive('/')}`}>Home</Link>
            <Link to="/about" className={`hover:text-purple-700 ${isActive('/about')}`}>About</Link>
            <Link to="/programs" className={`hover:text-purple-700 ${isActive('/programs')}`}>Programs</Link>
            <Link to="/events" className={`hover:text-purple-700 ${isActive('/events')}`}>Events</Link>
            <Link to="/sermons" className={`hover:text-purple-700 ${isActive('/sermons')}`}>Sermons</Link>
            <Link to="/gallery" className={`hover:text-purple-700 ${isActive('/gallery')}`}>Gallery</Link>
            <Link to="/leadership" className={`hover:text-purple-700 ${isActive('/leadership')}`}>Leadership</Link>
            <Link to="/contact" className={`hover:text-purple-700 ${isActive('/contact')}`}>Contact</Link>
          </nav>

          <button 
            className="md:hidden flex flex-col space-y-1"
            onClick={toggleMenu}
          >
            <span className="w-6 h-0.5 bg-purple-800"></span>
            <span className="w-6 h-0.5 bg-purple-800"></span>
            <span className="w-6 h-0.5 bg-purple-800"></span>
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-white p-4 rounded shadow-lg">
            <div className="flex flex-col space-y-3">
              <Link to="/" className={`hover:text-purple-700 ${isActive('/')}`} onClick={toggleMenu}>Home</Link>
              <Link to="/about" className={`hover:text-purple-700 ${isActive('/about')}`} onClick={toggleMenu}>About</Link>
              <Link to="/programs" className={`hover:text-purple-700 ${isActive('/programs')}`} onClick={toggleMenu}>Programs</Link>
              <Link to="/events" className={`hover:text-purple-700 ${isActive('/events')}`} onClick={toggleMenu}>Events</Link>
              <Link to="/sermons" className={`hover:text-purple-700 ${isActive('/sermons')}`} onClick={toggleMenu}>Sermons</Link>
              <Link to="/gallery" className={`hover:text-purple-700 ${isActive('/gallery')}`} onClick={toggleMenu}>Gallery</Link>
              <Link to="/leadership" className={`hover:text-purple-700 ${isActive('/leadership')}`} onClick={toggleMenu}>Leadership</Link>
              <Link to="/contact" className={`hover:text-purple-700 ${isActive('/contact')}`} onClick={toggleMenu}>Contact</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;