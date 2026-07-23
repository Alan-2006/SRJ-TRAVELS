import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Filter, Search, SlidersHorizontal, ArrowUpDown, X, MapPin, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import PackageCard from '../components/PackageCard';

export default function Packages() {
  const { packages, filters, setFilters, loading } = useApp();
  const location = useLocation();

  // Search keyword inside packages page
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular'); // popular | price-asc | price-desc | rating
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const categories = [
    'All',
    'Backwater & Houseboat',
    'Hill Station',
    'Beach & Cliff',
    'Honeymoon',
    'Pilgrimage'
  ];

  const destinationOptions = [
    'All',
    'Munnar',
    'Alleppey',
    'Wayanad',
    'Kovalam',
    'Thekkady',
    'Kumarakom',
    'Varkala',
    'Kochi'
  ];

  // Filter & sort logic
  const filteredPackages = useMemo(() => {
    return packages
      .filter((pkg) => {
        // Category filter
        if (filters.category !== 'All' && pkg.category !== filters.category) {
          return false;
        }

        // Destination filter
        if (filters.destination !== 'All') {
          const matchDest =
            pkg.destinationsCovered?.some((d) => d.toLowerCase().includes(filters.destination.toLowerCase())) ||
            pkg.location.toLowerCase().includes(filters.destination.toLowerCase());
          if (!matchDest) return false;
        }

        // Price filter
        if (pkg.price > filters.maxPrice) {
          return false;
        }

        // Duration filter
        if (filters.durationDays) {
          const d = parseInt(filters.durationDays, 10);
          if (d === 3 && pkg.durationDays > 3) return false;
          if (d === 6 && (pkg.durationDays < 4 || pkg.durationDays > 6)) return false;
          if (d === 10 && pkg.durationDays < 7) return false;
        }

        // Search term filter
        if (searchTerm.trim() !== '') {
          const q = searchTerm.toLowerCase();
          const match =
            pkg.title.toLowerCase().includes(q) ||
            pkg.location.toLowerCase().includes(q) ||
            pkg.overview.toLowerCase().includes(q) ||
            pkg.destinationsCovered?.some((d) => d.toLowerCase().includes(q));
          if (!match) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return (b.reviewCount || 0) - (a.reviewCount || 0); // popular default
      });
  }, [packages, filters, searchTerm, sortBy]);

  const resetFilters = () => {
    setFilters({
      category: 'All',
      destination: 'All',
      maxPrice: 35000,
      search: '',
      durationDays: ''
    });
    setSearchTerm('');
    setSortBy('popular');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Page Header */}
        <div className="bg-gradient-to-r from-kerala-900 to-kerala-800 rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 space-y-3 max-w-2xl">
            <div className="text-xs font-bold text-gold-400 uppercase tracking-widest">
              Kerala Tour Catalog
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Explore Kerala Packages
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              Filter by destination, price, or trip type to find your perfect Kerala holiday experience.
            </p>
          </div>
        </div>

        {/* Filter Bar & Sort Controls */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* DESKTOP FILTER SIDEBAR */}
          <aside className="hidden lg:block w-72 bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 space-y-6 sticky top-24">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 flex items-center gap-2 text-base">
                <Filter className="w-4 h-4 text-kerala-700" /> Filter Packages
              </h3>
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-kerala-700 hover:text-kerala-900 flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Category
              </label>
              <div className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilters({ ...filters, category: cat })}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors flex justify-between items-center ${
                      filters.category === cat
                        ? 'bg-kerala-700 text-white font-bold shadow'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{cat}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Destination Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Destination
              </label>
              <select
                value={filters.destination}
                onChange={(e) => setFilters({ ...filters, destination: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-kerala-600"
              >
                {destinationOptions.map((dest) => (
                  <option key={dest} value={dest}>
                    {dest === 'All' ? 'All Destinations' : dest}
                  </option>
                ))}
              </select>
            </div>

            {/* Duration Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Duration
              </label>
              <select
                value={filters.durationDays}
                onChange={(e) => setFilters({ ...filters, durationDays: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-kerala-600"
              >
                <option value="">Any Duration</option>
                <option value="3">1 - 3 Days (Short Gateway)</option>
                <option value="6">4 - 6 Days (Classic Kerala)</option>
                <option value="10">7+ Days (Complete Grand Tour)</option>
              </select>
            </div>

            {/* Max Price Range Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                <span className="uppercase tracking-wider">Max Price</span>
                <span className="text-kerala-800">₹{filters.maxPrice.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min={10000}
                max={40000}
                step={1000}
                value={filters.maxPrice}
                onChange={(e) => setFilters({ ...filters, maxPrice: parseInt(e.target.value, 10) })}
                className="w-full accent-kerala-700 cursor-pointer"
              />
            </div>
          </aside>

          {/* MAIN CONTENT AREA */}
          <main className="flex-1 space-y-6 w-full">
            
            {/* Top Controls: Search Input & Sort Dropdown */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col sm:flex-row justify-between items-center gap-4">
              
              {/* Search input */}
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search package or keyword..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-kerala-600"
                />
              </div>

              {/* Mobile Filter Toggle Button */}
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden w-full sm:w-auto bg-slate-100 text-slate-800 font-bold px-4 py-2 rounded-xl text-xs flex items-center justify-center gap-2 border border-slate-200"
              >
                <SlidersHorizontal className="w-4 h-4 text-kerala-700" /> Filter Packages
              </button>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <ArrowUpDown className="w-4 h-4 text-slate-500" />
                <span className="text-xs font-bold text-slate-600">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-kerala-600"
                >
                  <option value="popular">Most Popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>

            </div>

            {/* Package Results Count */}
            <div className="flex justify-between items-center text-xs text-slate-500 font-semibold px-1">
              <span>Showing {filteredPackages.length} package(s)</span>
              {(filters.category !== 'All' || filters.destination !== 'All' || searchTerm) && (
                <button onClick={resetFilters} className="text-kerala-700 hover:underline">
                  Clear Active Filters
                </button>
              )}
            </div>

            {/* Packages Grid */}
            {loading ? (
              <div className="text-center py-20 text-slate-500 font-semibold">
                Loading Kerala packages...
              </div>
            ) : filteredPackages.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-4">
                <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto text-2xl">
                  🌴
                </div>
                <h3 className="text-lg font-bold text-slate-900">No matching tour packages found</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Try broadening your price range, clearing destination filters, or search for custom requirements.
                </p>
                <button
                  onClick={resetFilters}
                  className="bg-kerala-800 text-white font-bold px-4 py-2 rounded-xl text-xs"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredPackages.map((pkg) => (
                  <PackageCard key={pkg.id} pkg={pkg} />
                ))}
              </div>
            )}

          </main>
        </div>

      </div>

      {/* MOBILE FILTER MODAL DRAWER */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-80 max-w-full h-full p-6 space-y-6 overflow-y-auto shadow-2xl flex flex-col">
            <div className="flex justify-between items-center border-b pb-4">
              <h3 className="font-bold text-slate-900 text-base">Filter Packages</h3>
              <button onClick={() => setMobileFilterOpen(false)} className="p-1 rounded-full text-slate-500">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4 flex-1">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">Category</label>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                  className="w-full border rounded-xl p-2.5 text-xs font-semibold"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">Destination</label>
                <select
                  value={filters.destination}
                  onChange={(e) => setFilters({ ...filters, destination: e.target.value })}
                  className="w-full border rounded-xl p-2.5 text-xs font-semibold"
                >
                  {destinationOptions.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full bg-kerala-900 text-white font-bold py-3 rounded-xl text-xs"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
