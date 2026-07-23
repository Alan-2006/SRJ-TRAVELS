import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import WhatsAppButton from './components/WhatsAppButton';
import ToastNotification from './components/ToastNotification';

// Pages
import Home from './pages/Home';
import Packages from './pages/Packages';
import PackageDetail from './pages/PackageDetail';
import Destinations from './pages/Destinations';
import Cabs from './pages/Cabs';
import CustomItinerary from './pages/CustomItinerary';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <AppProvider>
      <Router>
        <div className="flex flex-col min-h-screen font-sans">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/packages" element={<Packages />} />
              <Route path="/packages/:idOrSlug" element={<PackageDetail />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/cabs" element={<Cabs />} />
              <Route path="/custom-itinerary" element={<CustomItinerary />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </div>
          <Footer />
          <EnquiryModal />
          <WhatsAppButton />
          <ToastNotification />
        </div>
      </Router>
    </AppProvider>
  );
}
