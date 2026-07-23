import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Contact() {
  const { submitEnquiry } = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const ok = await submitEnquiry({
      name,
      phone,
      email,
      destination: subject,
      packageTitle: `Contact Page Inquiry: ${subject}`,
      category: 'General Enquiry',
      message
    });

    setSubmitting(false);
    if (ok) {
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 space-y-12">
      
      {/* Hero Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-kerala-900 via-kerala-800 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-bold text-gold-400 uppercase tracking-widest">
              We are here to help
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              Contact SRJ Travels
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Have questions about Kerala tour packages, houseboat availability, or taxi bookings? Speak directly with our Kochi office team.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left Column: Direct Contact Info */}
          <div className="space-y-6">
            
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-6">
              <h2 className="text-xl font-bold text-slate-900 border-l-4 border-kerala-600 pl-3">
                Kochi Main Office
              </h2>

              <ul className="space-y-4 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-kerala-50 text-kerala-700 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Office Address</div>
                    <div className="text-slate-500 leading-relaxed">
                      SRJ Travels House, Marine Drive Road, Shanmugham Road Junction, Kochi, Kerala 682031, India
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-kerala-50 text-kerala-700 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Direct Phone Support</div>
                    <a href="tel:+919876543210" className="text-kerala-800 font-bold hover:underline">
                      +91 98765 43210
                    </a>
                    <div className="text-[11px] text-slate-400">Available 24/7 for on-road guests</div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-kerala-50 text-kerala-700 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Email Address</div>
                    <a href="mailto:info@srjtravels.com" className="text-slate-600 hover:text-kerala-800">
                      info@srjtravels.com
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-gold-50 text-gold-700 flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Business Working Hours</div>
                    <div className="text-slate-500 text-xs">
                      Monday – Saturday: 9:00 AM – 8:00 PM<br />
                      Sunday: 10:00 AM – 5:00 PM (Emergency Call Active)
                    </div>
                  </div>
                </li>
              </ul>

              <div className="pt-2">
                <a
                  href="https://wa.me/919876543210?text=Hi%20SRJ%20Travels,%20I%20want%20to%20enquire%20about%20a%20Kerala%20trip"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow text-xs flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-current" /> Instant WhatsApp Chat
                </a>
              </div>
            </div>

          </div>

          {/* Middle Column: Interactive Contact Form */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200 space-y-6">
              <div className="border-l-4 border-kerala-700 pl-3">
                <h2 className="text-2xl font-black text-slate-900">
                  Send Us a Message
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Fill out the form below and our Kerala travel manager will reply within 30 minutes.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Nair"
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
                    <label className="block font-bold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="rahul@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Subject / Enquiry Type</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 font-semibold focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                    >
                      <option value="General Enquiry">General Tour Enquiry</option>
                      <option value="Houseboat Booking">Houseboat Booking</option>
                      <option value="Munnar Hill Package">Munnar Hill Package</option>
                      <option value="Taxi Rental">Taxi & Cab Rental</option>
                      <option value="Pilgrimage Yatra">Pilgrimage Yatra</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Message Details *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your trip dates, number of travelers, or special requirements..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-slate-950 font-black py-3.5 rounded-xl shadow-lg text-sm flex items-center justify-center gap-2 transform active:scale-98 disabled:opacity-50"
                >
                  {submitting ? 'Sending Message...' : 'Send Message to SRJ Travels'}
                </button>
              </form>
            </div>

            {/* Embedded Google Map centered on Kochi, Kerala office location */}
            <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md h-72">
              <iframe
                title="SRJ Travels Kerala Office Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.076625807954!2d76.2755!3d9.9790!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d514abec6bf%3A0x286377755b40ff0!2sMarine%20Drive%2C%20Kochi%2C%20Kerala%20682031!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
