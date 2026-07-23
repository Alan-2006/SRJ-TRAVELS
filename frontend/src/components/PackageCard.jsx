import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, MapPin, CheckCircle, ArrowRight, Tag, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function PackageCard({ pkg }) {
  const { openEnquiryModal } = useApp();

  const discountPercent = pkg.originalPrice
    ? Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)
    : null;

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1">
      {/* Card Header Image & Badges */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={pkg.thumbnail}
          alt={pkg.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

        {/* Category Tag */}
        <div className="absolute top-3 left-3 bg-kerala-900/90 text-gold-300 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase shadow">
          {pkg.category}
        </div>

        {/* Discount Badge */}
        {discountPercent > 0 && (
          <div className="absolute top-3 right-3 bg-red-600 text-white font-extrabold px-2.5 py-0.5 rounded-full text-xs shadow flex items-center gap-1">
            <Tag className="w-3 h-3" /> Save {discountPercent}%
          </div>
        )}

        {/* Bottom Floating Info overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end text-white">
          <div className="flex items-center gap-1 text-xs bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-lg">
            <Clock className="w-3.5 h-3.5 text-gold-400" />
            <span className="font-semibold">{pkg.duration}</span>
          </div>
          <div className="flex items-center gap-1 bg-gold-500 text-slate-950 px-2 py-0.5 rounded-md text-xs font-extrabold">
            <Star className="w-3.5 h-3.5 fill-current" /> {pkg.rating} ({pkg.reviewCount})
          </div>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Location */}
          <div className="flex items-center gap-1 text-xs text-kerala-700 font-semibold">
            <MapPin className="w-3.5 h-3.5" />
            <span>{pkg.location}</span>
          </div>

          {/* Package Title */}
          <Link to={`/packages/${pkg.slug || pkg.id}`} className="block">
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-kerala-700 transition-colors line-clamp-2 leading-snug">
              {pkg.title}
            </h3>
          </Link>

          {/* Short Destinations Covered */}
          <p className="text-xs text-slate-500 line-clamp-1">
            <span className="font-semibold text-slate-700">Covers:</span> {pkg.destinationsCovered?.join(' • ')}
          </p>

          {/* Key Inclusions Tags */}
          <div className="pt-2 flex flex-wrap gap-1.5">
            {(pkg.inclusions || []).slice(0, 3).map((inc, i) => (
              <span key={i} className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded flex items-center gap-1 font-medium">
                <CheckCircle className="w-3 h-3 text-kerala-600" /> {inc}
              </span>
            ))}
          </div>
        </div>

        {/* Card Footer Price & Buttons */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400">Starting from</div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-extrabold text-kerala-900">
                ₹{pkg.price?.toLocaleString('en-IN')}
              </span>
              {pkg.originalPrice && (
                <span className="text-xs text-slate-400 line-through">
                  ₹{pkg.originalPrice?.toLocaleString('en-IN')}
                </span>
              )}
              <span className="text-[10px] text-slate-500 font-medium">/ person</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/packages/${pkg.slug || pkg.id}`}
              className="p-2 rounded-xl text-kerala-800 bg-kerala-50 hover:bg-kerala-100 transition-colors text-xs font-bold"
              title="View Complete Day-by-Day Itinerary"
            >
              Details
            </Link>

            <button
              onClick={() => openEnquiryModal(pkg)}
              className="bg-gold-500 hover:bg-gold-600 text-slate-950 font-bold px-3.5 py-2 rounded-xl text-xs shadow hover:shadow-md transition-all flex items-center gap-1"
            >
              Enquire <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
