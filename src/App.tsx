import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import GlobalMarkets from './pages/GlobalMarkets';
import Services from './pages/Services';
import Safety from './pages/Safety';
import DriveWithUs from './pages/DriveWithUs';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import { LanguageProvider } from './contexts/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gradient-to-br from-[#1A0535] via-[#2D1050] to-[#1A0535]">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/markets" element={<GlobalMarkets />} />
            <Route path="/services" element={<Services />} />
            <Route path="/safety" element={<Safety />} />
            <Route path="/drive" element={<DriveWithUs />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;