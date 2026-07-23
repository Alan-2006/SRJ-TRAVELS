import React, { useState } from 'react';
import { Car, ShieldCheck, Users, Luggage, MapPin, PhoneCall, CheckCircle, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Cabs() {
  const { cabs, submitCabEnquiry } = useApp();

  const [selectedCab, setSelectedCab] = useState(null);
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [days, setDays] = useState(3);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const ok = await submitCabEnquiry({
      name,
      phone,
      cabId: selectedCab ? selectedCab.id : 'cab-1',
      pickupLocation: pickup,
      dropLocation: drop,
      travelDate,
      days,
      message
    });

    setSubmitting(false);
    if (ok) {
      setName('');
      setPhone('');
      setPickup('');
      setDrop('');
      setMessage('');
      setSelectedCab(null);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 space-y-12">
      
      {/* Hero Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-kerala-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-bold text-gold-400 uppercase tracking-widest flex items-center gap-1.5">
              <Car className="w-4 h-4" /> Kerala Taxi & Cab Rental Services
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              Reliable Private Cabs with Local Drivers
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Airport transfers (Cochin COK / Trivandrum TRV), Munnar hill drivers, Alleppey backwater drops, and outstation sightseeing in clean AC Sedans, Innova Crysta, or Tempo Travellers.
            </p>
          </div>
        </div>
      </div>

      {/* Fleet Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            SRJ Travels Fleet Options
          </h2>
          <p className="text-xs text-slate-600">
            All vehicles are equipped with AC, GPS, clean interiors, and experienced local English/Hindi/Malayalam speaking drivers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cabs.map((cab) => (
            <div
              key={cab.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={cab.image}
                    alt={cab.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-kerala-900 text-gold-300 px-3 py-1 rounded-full text-xs font-bold shadow">
                    {cab.type}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold text-slate-900">{cab.name}</h3>

                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-kerala-700" /> {cab.capacity}
                    </span>
                    <span className="flex items-center gap-1">
                      <Luggage className="w-4 h-4 text-kerala-700" /> {cab.luggage}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-1">
                    <div className="text-xs font-bold text-slate-700">Outstation Tariff:</div>
                    <div className="text-lg font-black text-kerala-900">
                      ₹{cab.ratePerKm} <span className="text-xs font-normal text-slate-500">/ km (Min {cab.minPerDayKm} km/day)</span>
                    </div>
                  </div>

                  <div className="pt-2 space-y-1 text-xs text-slate-600">
                    <div className="font-bold text-slate-800">Airport Pickup Rates (Est):</div>
                    <ul className="space-y-1 text-[11px]">
                      <li>• Cochin Airport (COK): <strong>₹{cab.airportRates?.cochinCOK}</strong></li>
                      <li>• Trivandrum Airport (TRV): <strong>₹{cab.airportRates?.trivandrumTRV}</strong></li>
                    </ul>
                  </div>

                  {/* Features checklist */}
                  <div className="pt-2 space-y-1">
                    {(cab.features || []).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-700 font-medium">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> {feat}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => {
                    setSelectedCab(cab);
                    window.scrollTo({ top: document.getElementById('cab-form')?.offsetTop - 100, behavior: 'smooth' });
                  }}
                  className="w-full bg-gold-500 hover:bg-gold-600 text-slate-950 font-bold py-2.5 rounded-xl text-xs shadow transition-all"
                >
                  Book {cab.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cab Booking Enquiry Form Section */}
      <section id="cab-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200 space-y-6">
          <div className="border-l-4 border-kerala-700 pl-4">
            <h2 className="text-2xl font-black text-slate-900">
              Book a Kerala Taxi / Request Cab Quote
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {selectedCab ? `Selected Vehicle: ${selectedCab.name}` : 'Fill in your route details below for an instant quote.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anand Menon"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Pickup Location</label>
                <input
                  type="text"
                  placeholder="e.g. Cochin Airport (COK) or Hotel"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Drop / Sightseeing Destinations</label>
                <input
                  type="text"
                  placeholder="e.g. Munnar, Thekkady & Alleppey"
                  value={drop}
                  onChange={(e) => setDrop(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Start Date</label>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Trip Duration (Days)</label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={days}
                  onChange={(e) => setDays(parseInt(e.target.value, 10))}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Additional Notes</label>
              <textarea
                rows={2}
                placeholder="Mention flight timing, luggage count, or driver language preference..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-kerala-800 to-kerala-900 hover:from-kerala-900 hover:to-slate-900 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-base transform active:scale-98 disabled:opacity-50"
            >
              {submitting ? 'Submitting Request...' : 'Submit Cab Booking Request'}
            </button>
          </form>
        </div>
      </section>

    </div>
  );
}
