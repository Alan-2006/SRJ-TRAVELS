import React, { useState, useEffect } from 'react';
import { ShieldCheck, Plus, Edit, Trash2, CheckCircle, Clock, Eye, Lock, LogOut, Package, Users, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AdminDashboard() {
  const {
    adminToken,
    loginAdmin,
    logoutAdmin,
    packages,
    enquiries,
    fetchEnquiries,
    savePackage,
    deletePackage,
    updateEnquiryStatus,
    showToast
  } = useApp();

  const [passcode, setPasscode] = useState('');
  const [activeTab, setActiveTab] = useState('enquiries'); // 'enquiries' | 'packages' | 'add-package'
  
  // Package Form state
  const [editingPkg, setEditingPkg] = useState(null);
  const [pkgFormData, setPkgFormData] = useState({
    title: '',
    category: 'Backwater & Houseboat',
    duration: '4 Days / 3 Nights',
    durationDays: 4,
    price: 14999,
    originalPrice: 18500,
    location: 'Munnar & Alleppey',
    destinationsCovered: 'Munnar, Alleppey, Kochi',
    overview: '',
    inclusions: 'Private AC Cab, Breakfast, Houseboat stay',
    exclusions: 'Airfare, Personal expenses',
    thumbnail: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop',
    featured: true
  });

  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    if (adminToken) {
      fetchEnquiries();
    }
  }, [adminToken]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    await loginAdmin(passcode);
  };

  const handleSavePackageSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...pkgFormData,
      id: editingPkg ? editingPkg.id : undefined,
      price: parseInt(pkgFormData.price, 10),
      originalPrice: parseInt(pkgFormData.originalPrice, 10),
      durationDays: parseInt(pkgFormData.durationDays, 10),
      destinationsCovered: typeof pkgFormData.destinationsCovered === 'string'
        ? pkgFormData.destinationsCovered.split(',').map((s) => s.trim())
        : pkgFormData.destinationsCovered,
      inclusions: typeof pkgFormData.inclusions === 'string'
        ? pkgFormData.inclusions.split(',').map((s) => s.trim())
        : pkgFormData.inclusions,
      exclusions: typeof pkgFormData.exclusions === 'string'
        ? pkgFormData.exclusions.split(',').map((s) => s.trim())
        : pkgFormData.exclusions,
    };

    const ok = await savePackage(payload, !!editingPkg);
    if (ok) {
      setEditingPkg(null);
      setActiveTab('packages');
      setPkgFormData({
        title: '',
        category: 'Backwater & Houseboat',
        duration: '4 Days / 3 Nights',
        durationDays: 4,
        price: 14999,
        originalPrice: 18500,
        location: 'Munnar & Alleppey',
        destinationsCovered: 'Munnar, Alleppey, Kochi',
        overview: '',
        inclusions: 'Private AC Cab, Breakfast, Houseboat stay',
        exclusions: 'Airfare, Personal expenses',
        thumbnail: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop',
        featured: true
      });
    }
  };

  const startEditPackage = (pkg) => {
    setEditingPkg(pkg);
    setPkgFormData({
      ...pkg,
      destinationsCovered: pkg.destinationsCovered?.join(', '),
      inclusions: pkg.inclusions?.join(', '),
      exclusions: pkg.exclusions?.join(', ')
    });
    setActiveTab('add-package');
  };

  // PASSCODE LOCK SCREEN
  if (!adminToken) {
    return (
      <div className="bg-slate-900 min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-6 text-slate-900 border border-slate-200">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 bg-kerala-900 text-gold-400 rounded-2xl flex items-center justify-center mx-auto shadow">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight">SRJ Travels Admin Login</h2>
            <p className="text-xs text-slate-500">
              Enter admin passcode to manage tour packages & enquiries.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs sm:text-sm">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Admin Passcode</label>
              <input
                type="password"
                required
                placeholder="Enter passcode (Default: admin123)"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 font-semibold focus:ring-2 focus:ring-kerala-600 focus:outline-none"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">Default passcode: <code className="bg-slate-100 px-1 py-0.5 rounded text-kerala-800 font-mono">admin123</code></span>
            </div>

            <button
              type="submit"
              className="w-full bg-kerala-900 hover:bg-kerala-950 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all text-sm"
            >
              Log Into Console
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredEnquiries = statusFilter === 'All'
    ? enquiries
    : enquiries.filter((e) => e.status === statusFilter);

  return (
    <div className="bg-slate-100 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Admin Header Bar */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xl border border-slate-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">Authenticated Admin</span>
              <span className="text-xs text-slate-400">SRJ Travels Console</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              Package & Enquiry Management
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchEnquiries}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 border border-slate-700"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Refresh Data
            </button>
            <button
              onClick={logoutAdmin}
              className="bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white font-bold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 border border-red-500/40 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>

        {/* Dashboard Aggregate Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="text-xs font-bold text-slate-500 uppercase">Total Packages</div>
            <div className="text-3xl font-black text-slate-900">{packages.length}</div>
            <div className="text-[11px] text-kerala-700 font-semibold">Active in Catalog</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="text-xs font-bold text-slate-500 uppercase">Total Enquiries</div>
            <div className="text-3xl font-black text-slate-900">{enquiries.length}</div>
            <div className="text-[11px] text-slate-500">Customer leads</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="text-xs font-bold text-slate-500 uppercase">New Leads</div>
            <div className="text-3xl font-black text-gold-600">
              {enquiries.filter((e) => e.status === 'New').length}
            </div>
            <div className="text-[11px] text-gold-700 font-semibold">Pending response</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="text-xs font-bold text-slate-500 uppercase">Confirmed / Closed</div>
            <div className="text-3xl font-black text-emerald-600">
              {enquiries.filter((e) => e.status === 'Confirmed' || e.status === 'Closed').length}
            </div>
            <div className="text-[11px] text-emerald-700 font-semibold">Converted Bookings</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveTab('enquiries')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeTab === 'enquiries'
                ? 'bg-kerala-900 text-white shadow'
                : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            Enquiries & Bookings ({enquiries.length})
          </button>

          <button
            onClick={() => setActiveTab('packages')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeTab === 'packages'
                ? 'bg-kerala-900 text-white shadow'
                : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            Manage Tour Packages ({packages.length})
          </button>

          <button
            onClick={() => {
              setEditingPkg(null);
              setActiveTab('add-package');
            }}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-1.5 ${
              activeTab === 'add-package'
                ? 'bg-gold-500 text-slate-950 shadow'
                : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Plus className="w-4 h-4" /> Add New Package
          </button>
        </div>

        {/* TAB 1: ENQUIRIES LIST */}
        {activeTab === 'enquiries' && (
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-xl font-extrabold text-slate-900">
                Customer Leads & Tour Enquiries
              </h2>

              <div className="flex items-center gap-2 text-xs font-semibold">
                <span className="text-slate-500">Filter Status:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-slate-100 border border-slate-300 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800"
                >
                  <option value="All">All Statuses</option>
                  <option value="New">New</option>
                  <option value="In Contact">In Contact</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 uppercase font-bold border-b border-slate-200">
                    <th className="p-3">Customer</th>
                    <th className="p-3">Phone & Email</th>
                    <th className="p-3">Package / Destination</th>
                    <th className="p-3">Travel Date</th>
                    <th className="p-3">Travelers</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredEnquiries.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-slate-400">
                        No enquiries matching status '{statusFilter}'
                      </td>
                    </tr>
                  ) : (
                    filteredEnquiries.map((enq) => (
                      <tr key={enq.id} className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-slate-900">{enq.name}</td>
                        <td className="p-3">
                          <div className="font-semibold text-kerala-800">{enq.phone}</div>
                          <div className="text-[11px] text-slate-400">{enq.email}</div>
                        </td>
                        <td className="p-3">
                          <div className="font-bold text-slate-800">{enq.packageTitle || enq.destination}</div>
                          <div className="text-[11px] font-medium text-slate-500">{enq.category}</div>
                        </td>
                        <td className="p-3 font-medium text-slate-700">{enq.travelDate || 'Flexible'}</td>
                        <td className="p-3 font-semibold">{enq.travelers}</td>
                        <td className="p-3">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              enq.status === 'New'
                                ? 'bg-amber-100 text-amber-800 border border-amber-300'
                                : enq.status === 'In Contact'
                                ? 'bg-blue-100 text-blue-800 border border-blue-300'
                                : enq.status === 'Confirmed'
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {enq.status}
                          </span>
                        </td>
                        <td className="p-3">
                          <select
                            value={enq.status}
                            onChange={(e) => updateEnquiryStatus(enq.id, e.target.value)}
                            className="bg-slate-50 border border-slate-300 rounded-lg text-[11px] p-1 font-semibold text-slate-800"
                          >
                            <option value="New">Mark New</option>
                            <option value="In Contact">Mark In Contact</option>
                            <option value="Confirmed">Mark Confirmed</option>
                            <option value="Closed">Mark Closed</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: PACKAGES LIST */}
        {activeTab === 'packages' && (
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-6">
            <h2 className="text-xl font-extrabold text-slate-900">
              Active Kerala Tour Packages Catalog
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <div key={pkg.id} className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm p-4 space-y-3 bg-white flex flex-col justify-between">
                  <div className="space-y-2">
                    <img src={pkg.thumbnail} alt={pkg.title} className="w-full h-36 object-cover rounded-xl" />
                    <div className="text-xs font-bold text-kerala-700">{pkg.category} • {pkg.duration}</div>
                    <h3 className="font-bold text-slate-900 line-clamp-1">{pkg.title}</h3>
                    <div className="text-sm font-black text-kerala-900">₹{pkg.price?.toLocaleString('en-IN')}</div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex justify-between items-center gap-2">
                    <button
                      onClick={() => startEditPackage(pkg)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1"
                    >
                      <Edit className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => deletePackage(pkg.id)}
                      className="bg-red-50 hover:bg-red-100 text-red-700 font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ADD / EDIT PACKAGE FORM */}
        {activeTab === 'add-package' && (
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200 space-y-6">
            <h2 className="text-xl font-extrabold text-slate-900 border-l-4 border-gold-500 pl-3">
              {editingPkg ? `Edit Package: ${editingPkg.title}` : 'Add New Kerala Tour Package'}
            </h2>

            <form onSubmit={handleSavePackageSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Package Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Wayanad Treehouse & Safari"
                    value={pkgFormData.title}
                    onChange={(e) => setPkgFormData({ ...pkgFormData, title: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 font-semibold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={pkgFormData.category}
                    onChange={(e) => setPkgFormData({ ...pkgFormData, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 font-semibold"
                  >
                    <option value="Backwater & Houseboat">Backwater & Houseboat</option>
                    <option value="Hill Station">Hill Station</option>
                    <option value="Beach & Cliff">Beach & Cliff</option>
                    <option value="Honeymoon">Honeymoon</option>
                    <option value="Pilgrimage">Pilgrimage</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Duration Text</label>
                  <input
                    type="text"
                    placeholder="e.g. 4 Days / 3 Nights"
                    value={pkgFormData.duration}
                    onChange={(e) => setPkgFormData({ ...pkgFormData, duration: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 font-semibold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Selling Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={pkgFormData.price}
                    onChange={(e) => setPkgFormData({ ...pkgFormData, price: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 font-semibold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Original Price (₹)</label>
                  <input
                    type="number"
                    value={pkgFormData.originalPrice}
                    onChange={(e) => setPkgFormData({ ...pkgFormData, originalPrice: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Location & Destinations Covered (Comma separated)</label>
                <input
                  type="text"
                  placeholder="Munnar, Alleppey, Kochi"
                  value={pkgFormData.destinationsCovered}
                  onChange={(e) => setPkgFormData({ ...pkgFormData, destinationsCovered: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Package Image URL</label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/..."
                  value={pkgFormData.thumbnail}
                  onChange={(e) => setPkgFormData({ ...pkgFormData, thumbnail: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Overview Description</label>
                <textarea
                  rows={3}
                  value={pkgFormData.overview}
                  onChange={(e) => setPkgFormData({ ...pkgFormData, overview: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 resize-none font-medium"
                />
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  type="submit"
                  className="bg-gold-500 hover:bg-gold-600 text-slate-950 font-black px-6 py-3 rounded-xl shadow text-sm"
                >
                  {editingPkg ? 'Update Package' : 'Publish Package'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('packages')}
                  className="bg-slate-200 text-slate-800 font-bold px-6 py-3 rounded-xl text-sm"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
