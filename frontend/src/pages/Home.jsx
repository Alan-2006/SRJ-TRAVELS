import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Compass, MapPin, Calendar, Users, Star, ArrowRight, ShieldCheck, Heart, Sparkles, PhoneCall, Award, Car, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import PackageCard from '../components/PackageCard';

export default function Home() {
  const { packages, destinations, testimonials, openEnquiryModal, setFilters } = useApp();
  const navigate = useNavigate();

  // Search Widget state
  const [searchDest, setSearchDest] = useState('');
  const [searchCategory, setSearchCategory] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setFilters({
      category: searchCategory || 'All',
      destination: searchDest || 'All',
      maxPrice: 35000,
      search: '',
      durationDays: ''
    });
    navigate('/packages');
  };

  const featuredPackages = packages.filter((p) => p.featured).slice(0, 6);

  const categories = [
    {
      name: 'Backwater & Houseboat',
      tagline: 'Alleppey & Kumarakom Lagoons',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600&auto=format&fit=crop',
      count: '12 Packages'
    },
    {
      name: 'Hill Station',
      tagline: 'Misty Munnar & Wayanad Peaks',
      image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=600&auto=format&fit=crop',
      count: '15 Packages'
    },
    {
      name: 'Beach & Cliff',
      tagline: 'Kovalam Waves & Varkala Overlooks',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=600&auto=format&fit=crop',
      count: '8 Packages'
    },
    {
      name: 'Honeymoon',
      tagline: 'Romantic Candlelight & Tea Estates',
      image: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?q=80&w=600&auto=format&fit=crop',
      count: '10 Packages'
    },
    {
      name: 'Pilgrimage',
      tagline: 'Guruvayur, Sabarimala & Temples',
      image: 'https://images.unsplash.com/photo-1600100397608-f010e423b971?q=80&w=600&auto=format&fit=crop',
      count: '6 Packages'
    },
    {
      name: 'Taxi & Cab Rentals',
      tagline: 'AC Dzire, Innova & Tempo Traveller',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600&auto=format&fit=crop',
      count: 'All Kerala Routes'
    }
  ];

  return (
    <div className="space-y-16 pb-12">
      
      {/* SECTION 1: HERO SCENERY CAROUSEL & SEARCH WIDGET */}
      <section className="relative min-h-[580px] lg:min-h-[660px] flex items-center justify-center bg-slate-950 overflow-hidden">
        {/* Background Scenery Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1920&auto=format&fit=crop"
            alt="Kerala Backwaters Scenery"
            className="w-full h-full object-cover opacity-65 scale-105 transform animate-pulse duration-[10000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-slate-950/80" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-8">
          
          <div className="inline-flex items-center gap-2 bg-kerala-900/80 border border-kerala-500/40 text-gold-300 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-lg backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span>Welcome to God's Own Country • SRJ Travels Kerala</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight max-w-4xl mx-auto leading-tight">
            Discover Kerala's Magic with <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-amber-500">SRJ Travels</span>
          </h1>

          <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto font-medium leading-relaxed">
            Luxury Houseboats in Alleppey • Misty Tea Gardens of Munnar • Golden Kovalam Beaches • Custom Itineraries & 24/7 Cab Support.
          </p>

          {/* Quick Tour Finder Search Widget */}
          <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-3xl shadow-2xl border border-white/40 text-slate-800 text-left">
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-kerala-700" /> Destination
                </label>
                <select
                  value={searchDest}
                  onChange={(e) => setSearchDest(e.target.value)}
                  className="w-full bg-slate-100 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-kerala-600"
                >
                  <option value="">All Destinations</option>
                  <option value="Munnar">Munnar (Hill Station)</option>
                  <option value="Alleppey">Alleppey (Backwaters)</option>
                  <option value="Wayanad">Wayanad (Rainforest)</option>
                  <option value="Kovalam">Kovalam (Beach)</option>
                  <option value="Thekkady">Thekkady (Wildlife)</option>
                  <option value="Varkala">Varkala (Cliff)</option>
                  <option value="Kochi">Kochi (Heritage)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1 flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-kerala-700" /> Package Category
                </label>
                <select
                  value={searchCategory}
                  onChange={(e) => setSearchCategory(e.target.value)}
                  className="w-full bg-slate-100 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-kerala-600"
                >
                  <option value="">All Categories</option>
                  <option value="Backwater & Houseboat">Backwater & Houseboat</option>
                  <option value="Hill Station">Misty Hill Stations</option>
                  <option value="Beach & Cliff">Beaches & Cliffs</option>
                  <option value="Honeymoon">Romantic Honeymoon</option>
                  <option value="Pilgrimage">Sacred Pilgrimage</option>
                </select>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-kerala-800 to-kerala-900 hover:from-kerala-900 hover:to-slate-900 text-white font-bold py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm transform active:scale-98"
                >
                  <Search className="w-4 h-4 text-gold-400" /> Search Packages
                </button>
              </div>
            </form>
          </div>

          {/* Quick trust metrics */}
          <div className="pt-4 flex flex-wrap justify-center items-center gap-6 sm:gap-12 text-slate-300 text-xs font-semibold">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-gold-400 fill-current" /> 4.9/5 Rating (1,200+ Reviews)
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Govt. Accredited Agency
            </div>
            <div className="flex items-center gap-2">
              <Car className="w-4 h-4 text-gold-400" /> 100% Sanitized Private Cabs
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2: KERALA EXPERIENCES CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="text-xs font-bold text-kerala-700 uppercase tracking-widest">
            Choose Your Travel Vibe
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            Kerala Tour Experience Categories
          </h2>
          <p className="text-slate-600 text-sm">
            Whether you seek peaceful backwater cruises, cool tea-clad mountain air, or sacred temple visits, SRJ Travels has you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              to={cat.name === 'Taxi & Cab Rentals' ? '/cabs' : `/packages?category=${encodeURIComponent(cat.name)}`}
              className="relative h-64 rounded-3xl overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              
              <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                <div className="text-xs font-bold text-gold-400 uppercase tracking-wide">
                  {cat.count}
                </div>
                <h3 className="text-xl font-extrabold group-hover:text-gold-300 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-300 font-medium">
                  {cat.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 3: FEATURED PACKAGES */}
      <section className="bg-slate-100/70 py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div className="space-y-2">
              <div className="text-xs font-bold text-kerala-700 uppercase tracking-widest">
                Handcrafted Itineraries
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
                Most Popular Kerala Packages
              </h2>
              <p className="text-slate-600 text-sm max-w-xl">
                Bestselling tour packages designed by SRJ Travels local Kerala specialists with top-rated resort stays and private cab transfers.
              </p>
            </div>

            <Link
              to="/packages"
              className="bg-white hover:bg-slate-50 border border-slate-300 text-kerala-900 font-bold px-5 py-2.5 rounded-xl shadow-sm hover:shadow transition-all text-sm flex items-center gap-2"
            >
              View All Tour Packages <ArrowRight className="w-4 h-4 text-gold-600" />
            </Link>
          </div>

          {/* Package Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: DESTINATIONS SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="text-xs font-bold text-kerala-700 uppercase tracking-widest">
            Explore Places
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            Kerala's Top Destination Highlights
          </h2>
          <p className="text-slate-600 text-sm">
            From the tea hills of Munnar to the palm lagoons of Alleppey, discover the unique charm of each region.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {destinations.slice(0, 8).map((dest) => (
            <Link
              key={dest.id}
              to={`/packages?destination=${dest.name}`}
              className="group relative rounded-2xl overflow-hidden h-48 border border-slate-200 shadow-sm hover:shadow-lg transition-all"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <h4 className="font-extrabold text-base group-hover:text-gold-300 transition-colors">
                  {dest.name}
                </h4>
                <p className="text-[11px] text-slate-300 line-clamp-1">
                  {dest.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE SRJ TRAVELS */}
      <section className="bg-kerala-950 text-white py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="text-xs font-bold text-gold-400 uppercase tracking-widest">
              Why Travelers Trust Us
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              The SRJ Travels Difference
            </h2>
            <p className="text-slate-300 text-sm">
              We are not just a travel agency; we are local Keralites passionate about giving you a memorable experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-kerala-900/60 border border-kerala-700/50 p-6 rounded-2xl space-y-3">
              <div className="w-12 h-12 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center font-bold">
                🌴
              </div>
              <h3 className="font-bold text-lg text-white">100% Kerala Experts</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Based right in Kochi, our local tour coordinators design authentic non-commercialized itineraries.
              </p>
            </div>

            <div className="bg-kerala-900/60 border border-kerala-700/50 p-6 rounded-2xl space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                🚗
              </div>
              <h3 className="font-bold text-lg text-white">Private AC Vehicles</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Clean, dedicated cabs (Dzire, Innova, Tempo) with polite local drivers who act as friendly guides.
              </p>
            </div>

            <div className="bg-kerala-900/60 border border-kerala-700/50 p-6 rounded-2xl space-y-3">
              <div className="w-12 h-12 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center font-bold">
                💰
              </div>
              <h3 className="font-bold text-lg text-white">Transparent Best Price</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                No hidden costs, no mandatory shopping stops. Complete clarity on inclusions and exclusions.
              </p>
            </div>

            <div className="bg-kerala-900/60 border border-kerala-700/50 p-6 rounded-2xl space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                📞
              </div>
              <h3 className="font-bold text-lg text-white">24/7 On-Trip Assistance</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Dedicated travel manager assigned to your trip to handle hotel check-ins, boat schedules, and emergency support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CUSTOM TRIP PLANNER CALLOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-gold-500 via-amber-500 to-gold-600 rounded-3xl p-8 sm:p-12 shadow-xl text-slate-950 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-3 text-center md:text-left max-w-xl">
            <div className="inline-block bg-slate-950 text-gold-400 px-3 py-1 rounded-full text-xs font-bold">
              Custom Itinerary Builder
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Want a Customized Kerala Trip Tailored Just For You?
            </h2>
            <p className="text-sm font-semibold text-slate-900">
              Tell us your duration, preferred places, and budget. Our Kerala travel planner will build your custom day-by-day plan!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/custom-itinerary"
              className="bg-slate-950 hover:bg-slate-900 text-white font-black px-6 py-3.5 rounded-2xl shadow-lg transition-all text-sm text-center flex items-center justify-center gap-2"
            >
              Build Custom Itinerary <ArrowRight className="w-4 h-4 text-gold-400" />
            </Link>
            <button
              onClick={() => openEnquiryModal()}
              className="bg-white hover:bg-slate-100 text-slate-950 font-bold px-6 py-3.5 rounded-2xl shadow text-sm transition-all"
            >
              Talk to Expert
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 7: TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="text-xs font-bold text-kerala-700 uppercase tracking-widest">
            Verified Reviews
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            What Our Travelers Say About SRJ Travels
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((rev) => (
            <div key={rev.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-gold-500">
                  {[...Array(rev.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-slate-600 italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-sm text-slate-900">{rev.name}</div>
                  <div className="text-[11px] text-slate-500">{rev.location} • {rev.tourPackage}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
