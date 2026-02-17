import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import Register from './pages/Register';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import DirectorMessage from './pages/DirectorMessage';
import HodMessage from './pages/HodMessage';
import Legacy from './pages/Legacy';
import Schedule from './pages/Schedule';
import Loader from './components/Loader';
import './index.css';

import { ThemeProvider } from './context/ThemeContext';
import { EventProvider } from './context/EventContext';
import { GalleryProvider } from './context/GalleryContext';
import { SiteConfigProvider } from './context/SiteConfigContext';
import Admin from './pages/Admin';

function App() {
  console.log('App Rendering...');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <SiteConfigProvider>
        <GalleryProvider>
          <EventProvider>
            {loading ? (
              <Loader />
            ) : (
              <Router>
                <div className="app">
                  <Navbar />
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/events" element={<Events />} />
                    <Route path="/gallery" element={<Gallery />} />
                    <Route path="/about" element={<Legacy />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/event/:id" element={<EventDetails />} />
                    <Route path="/register/:id" element={<Register />} />
                    <Route path="/director-message" element={<DirectorMessage />} />
                    <Route path="/hod-message" element={<HodMessage />} />
                    <Route path="/schedule" element={<Schedule />} />
                  </Routes>
                  <Footer />
                </div>
              </Router>
            )}
          </EventProvider>
        </GalleryProvider>
      </SiteConfigProvider>
    </ThemeProvider>
  );
}

export default App;
