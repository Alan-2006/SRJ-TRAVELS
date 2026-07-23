import React, { useState } from 'react';
import { Compass, CheckCircle2, Calendar, MapPin, Sparkles, Send, Users, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CustomItinerary() {
  const { submitEnquiry } = useApp();

  const [step, setStep] = useState(1);
  const [selectedDestinations, setSelectedDestinations] = useState(['Munnar', 'Alleppey']);
  const [duration, setDuration] = useState('5 Days / 4 Nights');
  const [travelStyle, setTravelStyle] = useState('Deluxe (3-4 Star Hotels + Houseboat)');
  const [travelers, setTravelers] = useState(2);
  const [travelDate, setTravelDate] = useState('');
  const [houseboatPreference, setHouseboatPreference] = useState('Private Deluxe Houseboat');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const destList = [
    { name: 'Munnar', desc: 'Tea Gardens & Waterfalls' },
    { name: 'Alleppey', desc: 'Backwaters & Houseboat' },
    { name: 'Wayanad', desc: 'Rainforest & Caves' },
    { name: 'Kovalam', desc: 'Beaches & Lighthouse' },
    { name: 'Thekkady', desc: 'Wildlife & Spice' },
    { name: 'Varkala', desc: 'Cliff Overlooks' },
    { name: 'Kumarakom', desc: 'Tranquil Lagoons' },
    { name: 'Kochi', desc: 'Fort Kochi Heritage' },
    { name: 'Guruvayur / Sabarimala', desc: 'Pilgrimage' }
  ];

  const toggleDestination = (destName) => {
    if (selectedDestinations.includes(destName)) {
      setSelectedDestinations(selectedDestinations.filter((d) => d !== destName));
    } else {
      setSelectedDestinations([...selectedDestinations, destName]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const fullMessage = `
[CUSTOM ITINERARY REQUEST]
• Destinations: ${selectedDestinations.join(', ')}
• Duration: ${duration}
• Style: ${travelStyle}
• Houseboat: ${houseboatPreference}
• Notes: ${message || 'None'}
    `.trim();

    const ok = await submitEnquiry({
      name,
      phone,
      email,
      destination: selectedDestinations.join(', '),
      packageTitle: `Custom Kerala Tour (${duration})`,
      travelDate: travelDate || 'Flexible',
      travelers,
      category: 'Custom Itinerary',
      message: fullMessage
    });

    setSubmitting(false);
    if (ok) {
      setStep(1);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-kerala-900 via-kerala-800 to-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-gold-500/20 text-gold-300 border border-gold-400/30 px-3 py-1 rounded-full text-xs font-bold">
            <Sparkles className="w-4 h-4 text-gold-400" /> Tailor-Made Kerala Experiences
          </div>
          <h1 className="text-3xl sm:text-4xl font-black">
            Design Your Custom Kerala Itinerary
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
            Choose your places, travel pace, and budget. Our Kerala travel expert will assemble a day-by-day plan with transparent pricing within 30 minutes!
          </p>
        </div>

        {/* Wizard Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200 space-y-8">
          
          {/* Progress Indicator */}
          <div className="flex justify-between items-center border-b border-slate-100 pb-6 text-xs font-bold text-slate-500">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-kerala-700 font-extrabold' : ''}`}>
              <span className={`w-7 h-7 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-kerala-700 text-white' : 'bg-slate-200'}`}>1</span>
              <span>Destinations</span>
            </div>
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-kerala-700 font-extrabold' : ''}`}>
              <span className={`w-7 h-7 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-kerala-700 text-white' : 'bg-slate-200'}`}>2</span>
              <span>Preferences</span>
            </div>
            <div className={`flex items-center gap-2 ${step >= 3 ? 'text-kerala-700 font-extrabold' : ''}`}>
              <span className={`w-7 h-7 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-kerala-700 text-white' : 'bg-slate-200'}`}>3</span>
              <span>Contact & Quote</span>
            </div>
          </div>

          {/* STEP 1: DESTINATION SELECTION */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-xl font-extrabold text-slate-900">
                  Step 1: Which Kerala places would you like to visit?
                </h3>
                <p className="text-xs text-slate-500">
                  Select one or more destinations for your tour.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {destList.map((d) => {
                  const isSelected = selectedDestinations.includes(d.name);
                  return (
                    <button
                      type="button"
                      key={d.name}
                      onClick={() => toggleDestination(d.name)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? 'bg-kerala-50 border-kerala-600 ring-2 ring-kerala-600/30 text-kerala-900 font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold">{d.name}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-kerala-700" />}
                      </div>
                      <div className="text-[11px] text-slate-500 font-normal mt-0.5">{d.desc}</div>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={selectedDestinations.length === 0}
                  className="bg-gold-500 hover:bg-gold-600 text-slate-950 font-bold px-6 py-3 rounded-xl shadow text-sm disabled:opacity-50"
                >
                  Continue to Preferences →
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: DURATION & STYLE */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-xl font-extrabold text-slate-900">
                  Step 2: Trip Duration & Travel Style
                </h3>
                <p className="text-xs text-slate-500">
                  Help us tune your accommodation level and stay preferences.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Expected Duration</label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 font-semibold"
                  >
                    <option value="3 Days / 2 Nights">3 Days / 2 Nights (Short Break)</option>
                    <option value="5 Days / 4 Nights">5 Days / 4 Nights (Most Popular)</option>
                    <option value="7 Days / 6 Nights">7 Days / 6 Nights (Classic Kerala)</option>
                    <option value="10 Days / 9 Nights">10 Days / 9 Nights (Complete Grand Tour)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Hotel Category / Style</label>
                  <select
                    value={travelStyle}
                    onChange={(e) => setTravelStyle(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 font-semibold"
                  >
                    <option value="Standard (3-Star Comfortable Resorts)">Standard (3-Star Comfortable Resorts)</option>
                    <option value="Deluxe (3-4 Star Premium Resorts + Houseboat)">Deluxe (3-4 Star Premium Resorts + Houseboat)</option>
                    <option value="Luxury (5-Star Heritage / Plunge Pool Villas)">Luxury (5-Star Heritage / Plunge Pool Villas)</option>
                    <option value="Honeymoon Romantic Package">Honeymoon Romantic Package</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Houseboat Preference</label>
                  <select
                    value={houseboatPreference}
                    onChange={(e) => setHouseboatPreference(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 font-semibold"
                  >
                    <option value="Private Deluxe Houseboat (AC Bed Time)">Private Deluxe Houseboat (AC Bed Time)</option>
                    <option value="Private Premium Houseboat (Full Time AC)">Private Premium Houseboat (Full Time AC)</option>
                    <option value="Luxury Plunge Pool Houseboat">Luxury Plunge Pool Houseboat</option>
                    <option value="No Houseboat (Resort Stay Only)">No Houseboat (Resort Stay Only)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Number of Travelers</label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={travelers}
                    onChange={(e) => setTravelers(parseInt(e.target.value, 10))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 font-semibold"
                  />
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="bg-slate-200 text-slate-800 font-bold px-5 py-2.5 rounded-xl text-xs"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="bg-gold-500 hover:bg-gold-600 text-slate-950 font-bold px-6 py-3 rounded-xl shadow text-sm"
                >
                  Continue to Final Step →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: CONTACT & SUBMIT */}
          {step === 3 && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-xl font-extrabold text-slate-900">
                  Step 3: Where should we send your Custom Quote?
                </h3>
                <p className="text-xs text-slate-500">
                  Selected: {selectedDestinations.join(', ')} • {duration} • {travelers} Traveler(s)
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Phone Number (WhatsApp) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="your.email@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Travel Date</label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1 text-xs">Special Requests / Preferences</label>
                <textarea
                  rows={2}
                  placeholder="Mention veg/non-veg meal preference, pickup location (COK airport), child age..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:ring-2 focus:ring-kerala-600 resize-none"
                />
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="bg-slate-200 text-slate-800 font-bold px-5 py-2.5 rounded-xl text-xs"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-gradient-to-r from-kerala-800 to-kerala-900 text-white font-black px-8 py-3.5 rounded-xl shadow-lg text-sm flex items-center gap-2 transform active:scale-98 disabled:opacity-50"
                >
                  {submitting ? 'Generating Custom Quote...' : 'Submit Custom Plan Request'}
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}
