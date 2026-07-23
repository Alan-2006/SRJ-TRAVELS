import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, MapPin, CheckCircle, XCircle, ChevronDown, ChevronUp, Share2, Calendar, Users, Phone, ShieldCheck, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function PackageDetail() {
  const { idOrSlug } = useParams();
  const { openEnquiryModal, submitEnquiry } = useApp();

  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImg, setSelectedImg] = useState('');
  const [openDay, setOpenDay] = useState(1); // Default open Day 1

  // Sticky Form State
  const [travelers, setTravelers] = useState(2);
  const [travelDate, setTravelDate] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestMsg, setGuestMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchPackageDetail = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/packages/${idOrSlug}`);
        const data = await res.json();
        if (data.success) {
          setPkg(data.package);
          setSelectedImg(data.package.heroImage || data.package.thumbnail);
        }
      } catch (err) {
        console.error('Failed to load package detail:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPackageDetail();
  }, [idOrSlug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500 font-semibold">
        Loading package itinerary details...
      </div>
    );
  }

  if (!pkg) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Package Not Found</h2>
        <p className="text-slate-500 text-sm">The package you are looking for might have been moved or updated.</p>
        <Link to="/packages" className="bg-kerala-800 text-white font-bold px-5 py-2.5 rounded-xl text-sm">
          Browse Tour Packages
        </Link>
      </div>
    );
  }

  const estimatedTotal = (pkg.price || 14999) * travelers;

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const ok = await submitEnquiry({
      name: guestName,
      phone: guestPhone,
      destination: pkg.location,
      packageTitle: pkg.title,
      travelDate: travelDate || 'Flexible',
      travelers,
      category: pkg.category,
      message: guestMsg || `Enquiry for ${pkg.title} - Est. Total: ₹${estimatedTotal}`
    });

    setSubmitting(false);
    if (ok) {
      setGuestName('');
      setGuestPhone('');
      setGuestMsg('');
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16 space-y-10">
      
      {/* SECTION 1: GALLERY & HERO HEADER */}
      <section className="bg-slate-900 text-white pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
            <Link to="/" className="hover:text-gold-400">Home</Link>
            <span>/</span>
            <Link to="/packages" className="hover:text-gold-400">Packages</Link>
            <span>/</span>
            <span className="text-slate-200 line-clamp-1">{pkg.title}</span>
          </div>

          {/* Title & Key Badges */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-kerala-700 text-gold-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {pkg.category}
              </span>
              <span className="bg-gold-500 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-md flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-current" /> {pkg.rating} ({pkg.reviewCount} reviews)
              </span>
              <span className="text-xs text-slate-300 font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-gold-400" /> {pkg.duration}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              {pkg.title}
            </h1>

            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 font-medium">
              <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0" />
              <span>Route: {pkg.destinationsCovered?.join(' → ')}</span>
            </div>
          </div>

          {/* Image Gallery Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2">
            <div className="lg:col-span-2 h-[340px] sm:h-[420px] rounded-2xl overflow-hidden shadow-xl relative border border-slate-800">
              <img
                src={selectedImg}
                alt={pkg.title}
                className="w-full h-full object-cover transition-all duration-500"
              />
            </div>

            <div className="grid grid-cols-3 lg:grid-cols-1 gap-3">
              {(pkg.gallery || [pkg.thumbnail]).slice(0, 3).map((imgUrl, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(imgUrl)}
                  className={`h-24 lg:h-32 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImg === imgUrl ? 'border-gold-400 ring-2 ring-gold-400/50' : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2: MAIN DETAILS & STICKY BOOKING FORM */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* LEFT COLUMN: OVERVIEW, HIGHLIGHTS, ITINERARY, INCLUSIONS */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Overview */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900 border-l-4 border-kerala-600 pl-3">
                Tour Package Overview
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed font-normal">
                {pkg.overview}
              </p>

              {/* Highlights Bullet Grid */}
              {pkg.highlights && pkg.highlights.length > 0 && (
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Major Tour Highlights
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {pkg.highlights.map((hl, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs font-semibold text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                        <CheckCircle className="w-4 h-4 text-kerala-600 mt-0.5 flex-shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Day-by-Day Itinerary Timeline Accordion */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-extrabold text-slate-900 border-l-4 border-kerala-600 pl-3">
                  Day-by-Day Tour Itinerary
                </h2>
                <span className="text-xs font-bold text-kerala-700 bg-kerala-50 px-3 py-1 rounded-full">
                  {pkg.itinerary?.length || 0} Days Planned
                </span>
              </div>

              <div className="space-y-4">
                {(pkg.itinerary || []).map((dayItem) => {
                  const isOpen = openDay === dayItem.day;
                  return (
                    <div
                      key={dayItem.day}
                      className="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300"
                    >
                      <button
                        onClick={() => setOpenDay(isOpen ? null : dayItem.day)}
                        className={`w-full p-4 text-left flex items-center justify-between gap-4 font-bold text-sm transition-colors ${
                          isOpen ? 'bg-kerala-900 text-white' : 'bg-slate-50 text-slate-900 hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`px-3 py-1 rounded-lg text-xs font-black ${isOpen ? 'bg-gold-500 text-slate-950' : 'bg-kerala-800 text-white'}`}>
                            Day {dayItem.day}
                          </span>
                          <span className="line-clamp-1">{dayItem.title}</span>
                        </div>
                        {isOpen ? <ChevronUp className="w-5 h-5 text-gold-400 flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />}
                      </button>

                      {isOpen && (
                        <div className="p-5 bg-white space-y-4 text-xs sm:text-sm text-slate-600 border-t border-slate-100">
                          <p className="leading-relaxed">{dayItem.description}</p>
                          
                          <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-4 text-xs font-medium text-slate-700">
                            {dayItem.meals && (
                              <div className="bg-gold-50 text-gold-900 px-3 py-1 rounded-md border border-gold-200">
                                🍽️ <strong>Meals:</strong> {dayItem.meals}
                              </div>
                            )}
                            {dayItem.accommodation && (
                              <div className="bg-kerala-50 text-kerala-900 px-3 py-1 rounded-md border border-kerala-200">
                                🏨 <strong>Stay:</strong> {dayItem.accommodation}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions & Exclusions Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Inclusions */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
                <h3 className="font-extrabold text-base text-emerald-800 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600" /> Package Inclusions
                </h3>
                <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
                  {(pkg.inclusions || []).map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold mt-0.5">•</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exclusions */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
                <h3 className="font-extrabold text-base text-red-800 flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-red-600" /> Package Exclusions
                </h3>
                <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
                  {(pkg.exclusions || []).map((exc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-red-500 font-bold mt-0.5">•</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: STICKY BOOKING & ESTIMATION FORM */}
          <aside className="sticky top-24 space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200 space-y-6">
              
              {/* Pricing Header */}
              <div className="space-y-1 pb-4 border-b border-slate-100">
                <div className="text-xs uppercase font-bold text-slate-400">Offer Price</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-kerala-900">
                    ₹{pkg.price?.toLocaleString('en-IN')}
                  </span>
                  {pkg.originalPrice && (
                    <span className="text-sm text-slate-400 line-through">
                      ₹{pkg.originalPrice?.toLocaleString('en-IN')}
                    </span>
                  )}
                  <span className="text-xs text-slate-500">/ person</span>
                </div>
                <div className="text-[11px] text-emerald-700 font-bold">
                  ✓ Price includes all taxes & private AC cab transfers
                </div>
              </div>

              {/* Instant Estimation Form */}
              <form onSubmit={handleBookingSubmit} className="space-y-4 text-xs">
                
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none font-semibold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Phone Number (WhatsApp) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none font-semibold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Travel Date</label>
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-2 text-slate-900 text-xs focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Travelers</label>
                    <select
                      value={travelers}
                      onChange={(e) => setTravelers(parseInt(e.target.value, 10))}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-2 text-slate-900 text-xs font-semibold focus:ring-2 focus:ring-kerala-600"
                    >
                      <option value={1}>1 Solo</option>
                      <option value={2}>2 Adults</option>
                      <option value={3}>3 Adults</option>
                      <option value={4}>4 Adults</option>
                      <option value={6}>6+ Family Group</option>
                    </select>
                  </div>
                </div>

                {/* Live total estimation */}
                <div className="bg-kerala-50 p-3 rounded-xl border border-kerala-200 flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-700">Estimated Total ({travelers} Person):</span>
                  <span className="text-sm font-black text-kerala-900">₹{estimatedTotal.toLocaleString('en-IN')}</span>
                </div>

                <div>
                  <textarea
                    rows={2}
                    placeholder="Any special requests (Houseboat type, veg food, hotel category)..."
                    value={guestMsg}
                    onChange={(e) => setGuestMsg(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-kerala-600 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-slate-950 font-black py-3 rounded-xl shadow-lg transition-all text-sm flex items-center justify-center gap-2 transform active:scale-98 disabled:opacity-50"
                >
                  {submitting ? 'Sending Request...' : 'Book / Enquire Package'}
                </button>

                <p className="text-[10px] text-slate-500 text-center flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-kerala-600" /> Free Cancellation options & 0 Booking Fees
                </p>
              </form>

              {/* Direct WhatsApp / Call support */}
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
                <a
                  href={`https://wa.me/919876543210?text=Hi%20SRJ%20Travels,%20I%20want%20to%20know%20more%20about%20${encodeURIComponent(pkg.title)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs text-center flex items-center justify-center gap-2"
                >
                  Chat on WhatsApp Directly
                </a>
              </div>

            </div>
          </aside>

        </div>
      </div>

    </div>
  );
}
