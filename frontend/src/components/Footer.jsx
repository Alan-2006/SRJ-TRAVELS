import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Phone, Mail, MapPin, MessageCircle, ShieldCheck, Heart, Award, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { showToast, submitEnquiry } = useApp();
  const [quickPhone, setQuickPhone] = useState('');

  const handleQuickCallback = async (e) => {
    e.preventDefault();
    if (!quickPhone) return;

    const ok = await submitEnquiry({
      name: 'Quick Callback Subscriber',
      phone: quickPhone,
      destination: 'Kerala General Inquiry',
      category: 'Callback Request',
      message: 'User requested a fast callback from website footer.'
    });

    if (ok) {
      setQuickPhone('');
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-4 border-kerala-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: About SRJ Travels */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-kerala-700 flex items-center justify-center text-gold-400">
                <Compass className="w-6 h-6" />
              </div>
              <div className="text-2xl font-extrabold text-white tracking-tight">
                SRJ <span className="text-gold-500">TRAVELS</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your trusted Kerala travel companion. Crafting unforgettable backwater houseboats, hill station retreats, beach holidays, and custom tour packages with authentic Kerala hospitality since 2014.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <div className="p-2 bg-slate-800 rounded-lg text-emerald-400 border border-slate-700">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <div className="text-white font-semibold">Government Approved Agent</div>
                <div className="text-slate-400">Reg No: KTD/SRJ/2014/KL</div>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 border-l-4 border-gold-500 pl-3">
              Explore Kerala
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/packages" className="hover:text-gold-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-kerala-500" /> Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/packages?category=Backwater+%26+Houseboat" className="hover:text-gold-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-kerala-500" /> Houseboat Cruises
                </Link>
              </li>
              <li>
                <Link to="/destinations" className="hover:text-gold-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-kerala-500" /> Popular Destinations
                </Link>
              </li>
              <li>
                <Link to="/cabs" className="hover:text-gold-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-kerala-500" /> Taxi & Cab Rentals
                </Link>
              </li>
              <li>
                <Link to="/custom-itinerary" className="hover:text-gold-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-kerala-500" /> Custom Trip Planner
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-kerala-500" /> About SRJ Travels
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Destinations */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 border-l-4 border-gold-500 pl-3">
              Top Destinations
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link to="/packages?destination=Munnar" className="bg-slate-800 hover:bg-kerala-900 p-2 rounded text-slate-300 hover:text-white transition-colors border border-slate-700">
                🌿 Munnar Hills
              </Link>
              <Link to="/packages?destination=Alleppey" className="bg-slate-800 hover:bg-kerala-900 p-2 rounded text-slate-300 hover:text-white transition-colors border border-slate-700">
                🛶 Alleppey
              </Link>
              <Link to="/packages?destination=Wayanad" className="bg-slate-800 hover:bg-kerala-900 p-2 rounded text-slate-300 hover:text-white transition-colors border border-slate-700">
                ⛰️ Wayanad
              </Link>
              <Link to="/packages?destination=Kovalam" className="bg-slate-800 hover:bg-kerala-900 p-2 rounded text-slate-300 hover:text-white transition-colors border border-slate-700">
                🏖️ Kovalam Beach
              </Link>
              <Link to="/packages?destination=Thekkady" className="bg-slate-800 hover:bg-kerala-900 p-2 rounded text-slate-300 hover:text-white transition-colors border border-slate-700">
                🐘 Thekkady
              </Link>
              <Link to="/packages?destination=Varkala" className="bg-slate-800 hover:bg-kerala-900 p-2 rounded text-slate-300 hover:text-white transition-colors border border-slate-700">
                🌅 Varkala Cliff
              </Link>
            </div>
          </div>

          {/* Col 4: Contact Info & Callback Request */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base border-l-4 border-gold-500 pl-3">
              Get in Touch
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 mt-1 flex-shrink-0" />
                <span>Marine Drive Road, Shanmugham Road Junction, Kochi, Kerala 682031</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-gold-400 font-semibold">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a href="mailto:info@srjtravels.com" className="hover:text-gold-400">info@srjtravels.com</a>
              </li>
            </ul>

            <div className="pt-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Request Instant Callback</label>
              <form onSubmit={handleQuickCallback} className="flex gap-2">
                <input
                  type="tel"
                  placeholder="Enter Mobile Number"
                  value={quickPhone}
                  onChange={(e) => setQuickPhone(e.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-gold-500 w-full"
                  required
                />
                <button
                  type="submit"
                  className="bg-gold-500 hover:bg-gold-600 text-slate-950 font-bold px-3 py-2 rounded-lg text-sm transition-colors flex-shrink-0"
                >
                  Call Me
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            © {new Date().getFullYear()} SRJ Travels Kerala. All Rights Reserved. Designed with passion for God's Own Country.
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <Link to="/contact" className="hover:text-white">Privacy Policy</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-white">Terms of Service</Link>
            <span>•</span>
            <Link to="/admin" className="hover:text-gold-400 font-medium">Admin Access</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
