import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';

import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';

import Home from './pages/home.jsx';
import Campaign from './pages/Campaigns.jsx';
import About from './pages/about.jsx';
import Contact from './pages/contact.jsx';

function App() {
  const [apiStatus, setApiStatus] = useState('Connecting...');

  useEffect(() => {
    fetch('https://localhost:7026/api/status')
      .then(response => response.json())
      .then(data => setApiStatus(data.message))
      .catch(() => setApiStatus('API connection failed.'));
  }, []);

  return (
    <BrowserRouter>
      <p className="text-center">
        Backend: {apiStatus}
      </p>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/campaigns" element={<Campaign />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />

      <a href="/campaigns" className="floating-campaign-btn">
        Start a Campaign <span>↗</span>
      </a>
    </BrowserRouter>
  );
}

export default App;