import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, MessageCircle, MapPin, Menu, X, ShieldCheck, Compass, Car, Calendar, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { openEnquiryModal, adminToken } = useApp();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Tour Packages', path: '/packages' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Taxi & Cabs', path: '/cabs' },
    { name: 'Custom Trip Planner', path: '/custom-itinerary' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-md">
      {/* Top Announcement Bar */}
      <div className="bg-kerala-900 text-slate-100 text-xs py-2 px-4 border-b border-kerala-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center md:justify-start">
            <span className="flex items-center gap-1 text-gold-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> Approved Kerala Travel Specialist
            </span>
            <span className="hidden sm:inline text-slate-400">•</span>
            <span className="hidden sm:flex items-center gap-1 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-kerala-400" /> Marine Drive, Kochi, Kerala
            </span>
            <span className="hidden md:inline text-slate-400">•</span>
            <span className="font-malayalam text-gold-300 font-medium hidden lg:inline">
              സ്വാഗതം (Swagatham to God's Own Country)
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a href="tel:+919876543210" className="flex items-center gap-1.5 hover:text-gold-300 transition-colors font-medium">
              <Phone className="w-3.5 h-3.5 text-gold-400" /> +91 98765 43210
            </a>
            <a
              href="https://wa.me/919876543210?text=Hi%20SRJ%20Travels,%20I%20want%20to%20enquire%20about%20Kerala%20Tour%20Packages"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-0.5 rounded-full font-medium transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" /> WhatsApp Us
            </a>
            {adminToken ? (
              <Link to="/admin" className="bg-gold-500 text-kerala-950 font-bold px-2 py-0.5 rounded text-[11px] hover:bg-gold-400">
                Admin Panel
              </Link>
            ) : (
              <Link to="/admin" className="text-slate-400 hover:text-white text-[11px] underline">
                Admin Login
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex justify-between items-center">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-kerala-900 to-kerala-600 flex items-center justify-center text-gold-400 shadow-md group-hover:scale-105 transition-transform">
            <Compass className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="text-2xl font-extrabold tracking-tight text-kerala-900 leading-tight">
              SRJ <span className="text-gold-600">TRAVELS</span>
            </div>
            <div className="text-[10px] font-semibold text-slate-500 tracking-wider uppercase">
              Kerala Tour Packages & Houseboats
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                isActive(link.path)
                  ? 'bg-kerala-50 text-kerala-800 shadow-sm border border-kerala-200'
                  : 'text-slate-700 hover:text-kerala-800 hover:bg-slate-100'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => openEnquiryModal()}
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Quick Enquiry
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-kerala-900" /> : <Menu className="w-6 h-6 text-kerala-900" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-base font-semibold transition-colors ${
                  isActive(link.path)
                    ? 'bg-kerala-700 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openEnquiryModal();
              }}
              className="w-full bg-gold-500 text-white font-bold py-3 rounded-xl shadow text-center"
            >
              Enquire Now
            </button>
            <a
              href="tel:+919876543210"
              className="w-full bg-kerala-900 text-white font-semibold py-2.5 rounded-xl text-center flex items-center justify-center gap-2 text-sm"
            >
              <Phone className="w-4 h-4 text-gold-400" /> Call +91 98765 43210
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
