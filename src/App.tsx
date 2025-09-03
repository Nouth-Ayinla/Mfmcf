// src/App.tsx\
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header, Footer, FontAwesomeInit } from './components';
import { 
  Home, 
  About, 
  Programs, 
  Events, 
  Gallery, 
  Leadership, 
  Contact, 
  Sermons 
} from './pages';

function App() {
  return (
    <Router>
      <div className="App">
        <FontAwesomeInit />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/events" element={<Events />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/leadership" element={<Leadership />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/sermons" element={<Sermons />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;