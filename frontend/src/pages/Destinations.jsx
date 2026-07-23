import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Compass, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Destinations() {
  const { destinations } = useApp();

  return (
    <div className="bg-slate-50 min-h-screen py-10 space-y-12">
      
      {/* Hero Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-kerala-950 via-kerala-900 to-kerala-800 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="text-xs font-bold text-gold-400 uppercase tracking-widest">
              God's Own Country Guide
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              Kerala Destinations
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Explore Kerala's diverse landscape — from misty mountain tea slopes in Munnar to pristine palm backwaters in Alleppey and sun-kissed beaches in Kovalam.
            </p>
          </div>
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row group"
            >
              {/* Destination Image */}
              <div className="md:w-5/12 h-64 md:h-auto relative overflow-hidden flex-shrink-0">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-kerala-900/90 text-gold-300 px-3 py-1 rounded-full text-xs font-bold shadow">
                  {dest.category}
                </div>
              </div>

              {/* Destination Content */}
              <div className="p-6 md:w-7/12 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h2 className="text-2xl font-extrabold text-slate-900 group-hover:text-kerala-700 transition-colors">
                      {dest.name}
                    </h2>
                  </div>

                  <p className="text-xs font-bold text-kerala-800">
                    {dest.tagline}
                  </p>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {dest.description}
                  </p>

                  <div className="pt-2 text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gold-600" />
                    <span>Best Time: <strong>{dest.bestTimeToVisit}</strong></span>
                  </div>

                  {/* Top Attractions badges */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {(dest.attractions || []).slice(0, 3).map((att, i) => (
                      <span key={i} className="text-[11px] bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md font-medium">
                        📍 {att}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <Link
                    to={`/packages?destination=${dest.name}`}
                    className="bg-gold-500 hover:bg-gold-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow transition-all"
                  >
                    Explore {dest.name} Packages <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
