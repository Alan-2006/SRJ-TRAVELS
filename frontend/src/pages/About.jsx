import React from 'react';
import { Compass, ShieldCheck, Heart, Users, Award, MapPin } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-slate-50 min-h-screen py-10 space-y-12">
      
      {/* Hero Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-kerala-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-bold text-gold-400 uppercase tracking-widest flex items-center gap-1">
              <Compass className="w-4 h-4" /> About SRJ Travels Kerala
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              Rooted in Kerala's Heritage & Hospitality
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Serving travelers from India and around the globe since 2014. We create unforgettable journeys across God's Own Country.
            </p>
          </div>
        </div>
      </div>

      {/* Main Story & Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <div className="text-xs font-bold text-kerala-700 uppercase tracking-wider">
              Our Story
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              10+ Years of Crafting Authentic Kerala Memories
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Founded in Kochi, Kerala, <strong>SRJ Travels</strong> started with a simple belief: every traveler deserves to experience Kerala like a cherished guest in a local home. 
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Over the past decade, we have hosted over 15,000 happy families, honeymoon couples, and solo explorers. From organizing traditional Kettuvallam houseboat stays in Alleppey to arranging hill retreats in Munnar tea estates and sacred temple yatras, our local expertise ensures zero hassle and 100% satisfaction.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 h-80 sm:h-96">
            <img
              src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1000&auto=format&fit=crop"
              alt="SRJ Travels Kerala Backwaters"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-kerala-50 text-kerala-700 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900">Government Accredited</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Fully recognized tour operator registered with Kerala Tourism department with complete safety compliance.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-gold-50 text-gold-700 flex items-center justify-center font-bold">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900">Personalized Care</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              No generic cookie-cutter tours. Every itinerary is customized to your pace, dietary preferences, and budget.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-kerala-50 text-kerala-700 flex items-center justify-center font-bold">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900">Friendly Local Team</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Our drivers and tour managers are local Keralites who speak English, Hindi, Tamil, and Malayalam.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
