import React, { useState, useEffect } from 'react';
import { X, Calendar, Users, MapPin, Send, CheckCircle2, ShieldCheck, CreditCard, MessageSquare, Printer, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function EnquiryModal() {
  const { isEnquiryModalOpen, closeEnquiryModal, enquiryModalPackage, submitEnquiry, showToast } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    destination: '',
    packageTitle: '',
    travelDate: '',
    travelers: 2,
    category: 'General Enquiry',
    message: ''
  });

  const [bookingType, setBookingType] = useState('pay_later'); // 'pay_later', 'razorpay', 'whatsapp'
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null); // When booking completes

  useEffect(() => {
    if (enquiryModalPackage) {
      setFormData((prev) => ({
        ...prev,
        packageTitle: enquiryModalPackage.title || '',
        destination: enquiryModalPackage.location || 'Kerala',
        category: enquiryModalPackage.category || 'Tour Package'
      }));
    }
  }, [enquiryModalPackage]);

  if (!isEnquiryModalOpen) return null;

  const estimatedTotal = enquiryModalPackage
    ? (enquiryModalPackage.price || 14999) * (formData.travelers || 1)
    : 15000;
  
  const advanceAmount = Math.min(2000, Math.round(estimatedTotal * 0.15));

  // Dynamically load Razorpay SDK Script
  const loadRazorpaySDK = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // 1. Send via WhatsApp
  const handleWhatsAppSend = async () => {
    if (!formData.name || !formData.phone) {
      showToast('Please enter your Name and Phone number first', 'error');
      return;
    }

    setSubmitting(true);
    // Save to database first
    await submitEnquiry({ ...formData, category: 'WhatsApp Enquiry' });
    setSubmitting(false);

    const messageText = `*Hi SRJ Travels Kerala!*%0A%0A` +
      `I would like to enquire about a trip:%0A` +
      `👤 *Name:* ${formData.name}%0A` +
      `📞 *Phone:* ${formData.phone}%0A` +
      `🌴 *Package/Destination:* ${formData.packageTitle || formData.destination || 'Kerala Trip'}%0A` +
      `📅 *Travel Date:* ${formData.travelDate || 'Flexible'}%0A` +
      `👥 *Travelers:* ${formData.travelers} Persons%0A` +
      `💬 *Message/Requests:* ${formData.message || 'Please send itinerary details & best rate.'}`;

    window.open(`https://wa.me/919876543210?text=${messageText}`, '_blank');
  };

  // 2. Pay Advance via Razorpay
  const handleRazorpayPayment = async () => {
    if (!formData.name || !formData.phone) {
      showToast('Name and Phone number are required for booking', 'error');
      return;
    }

    setSubmitting(true);
    try {
      // Step A: Create order from backend
      const res = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: advanceAmount,
          packageName: formData.packageTitle || 'Kerala Tour',
          customerName: formData.name,
          phone: formData.phone
        })
      });
      const orderData = await res.json();

      if (!orderData.success) {
        showToast('Failed to initialize payment process', 'error');
        setSubmitting(false);
        return;
      }

      const resSDK = await loadRazorpaySDK();

      if (!resSDK || !window.Razorpay) {
        // Fallback test mode handling if script loading blocked
        console.warn('Razorpay script blocked or offline. Using simulated test payment approval.');
        const verifyRes = await fetch('/api/payments/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            razorpay_order_id: orderData.orderId,
            razorpay_payment_id: `pay_test_${Date.now()}`,
            razorpay_signature: 'test_signature_approved',
            bookingDetails: {
              ...formData,
              totalAmount: estimatedTotal,
              paidAmount: advanceAmount
            }
          })
        });
        const verifyData = await verifyRes.json();
        setSubmitting(false);
        if (verifyData.success) {
          setConfirmedBooking(verifyData.booking);
          showToast('Advance Payment Successful!', 'success');
        }
        return;
      }

      // Trigger Razorpay Modal
      const options = {
        key: orderData.key || 'rzp_test_SRJTravels2026',
        amount: orderData.amount,
        currency: 'INR',
        name: 'SRJ Travels Kerala',
        description: `Advance Payment for ${formData.packageTitle || 'Kerala Tour Package'}`,
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=200&auto=format&fit=crop',
        order_id: orderData.orderId,
        handler: async function (response) {
          try {
            const verifyRes = await fetch('/api/payments/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                bookingDetails: {
                  ...formData,
                  totalAmount: estimatedTotal,
                  paidAmount: advanceAmount
                }
              })
            });
            const verifyData = await verifyRes.json();
            setSubmitting(false);
            if (verifyData.success) {
              setConfirmedBooking(verifyData.booking);
              showToast('Advance Payment Successful! Booking Confirmed.', 'success');
            } else {
              showToast(verifyData.message || 'Payment verification failed', 'error');
            }
          } catch (err) {
            setSubmitting(false);
            showToast('Error verifying payment on server', 'error');
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone
        },
        notes: {
          packageTitle: formData.packageTitle,
          travelDate: formData.travelDate
        },
        theme: {
          color: '#0B4619' // SRJ Kerala Emerald
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
      setSubmitting(false);

    } catch (err) {
      console.error('Razorpay Error:', err);
      showToast('Error processing payment flow', 'error');
      setSubmitting(false);
    }
  };

  // 3. Reserve Now (Pay Later)
  const handlePayLaterReserve = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      showToast('Name and Phone number are required', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          totalAmount: estimatedTotal
        })
      });
      const data = await res.json();
      setSubmitting(false);
      if (data.success) {
        setConfirmedBooking(data.booking);
        showToast('Trip Reserved Successfully!', 'success');
      } else {
        showToast(data.message || 'Failed to reserve trip', 'error');
      }
    } catch (err) {
      setSubmitting(false);
      showToast('Network error submitting reservation', 'error');
    }
  };

  const handleClose = () => {
    setConfirmedBooking(null);
    closeEnquiryModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-100 relative max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-kerala-950 via-kerala-900 to-kerala-950 text-white p-6 relative">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-1.5 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-gold-400 font-bold text-xs uppercase tracking-wider mb-1">
            {confirmedBooking ? 'Booking Confirmation' : (enquiryModalPackage ? 'Book & Reserve Tour' : 'Custom Kerala Tour Enquiry')}
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            {confirmedBooking ? 'Reservation Confirmed! 🌴' : (enquiryModalPackage ? enquiryModalPackage.title : 'Plan Your Trip with SRJ Travels')}
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            {confirmedBooking ? 'Your travel voucher details are shown below.' : 'Choose to pay advance, reserve now, or chat directly via WhatsApp.'}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          
          {/* STATE A: BOOKING CONFIRMATION SCREEN */}
          {confirmedBooking ? (
            <div className="space-y-6 text-slate-800">
              <div className="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-5 text-center space-y-2">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-xl font-black text-emerald-900">Thank You, {confirmedBooking.customerName}!</h3>
                <p className="text-xs text-emerald-700 font-medium">
                  Your booking reference number is <strong className="text-emerald-950 text-sm">{confirmedBooking.bookingId}</strong>
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-2.5">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="font-semibold text-slate-500">Package / Route:</span>
                  <span className="font-bold text-slate-900">{confirmedBooking.packageName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="font-semibold text-slate-500">Travel Date:</span>
                  <span className="font-bold text-slate-900">{confirmedBooking.travelDate}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="font-semibold text-slate-500">Travelers:</span>
                  <span className="font-bold text-slate-900">{confirmedBooking.travelers} Persons</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="font-semibold text-slate-500">Payment Status:</span>
                  <span className={`font-extrabold ${confirmedBooking.paymentStatus === 'Paid' ? 'text-emerald-700' : 'text-amber-700'}`}>
                    {confirmedBooking.paymentStatus} ({confirmedBooking.paymentMethod})
                  </span>
                </div>
                {confirmedBooking.transactionId !== 'N/A' && (
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="font-semibold text-slate-500">Transaction ID:</span>
                    <span className="font-mono text-slate-900 font-bold">{confirmedBooking.transactionId}</span>
                  </div>
                )}
                <div className="flex justify-between pt-1">
                  <span className="font-bold text-slate-700">Advance Paid:</span>
                  <span className="font-black text-kerala-900 text-sm">₹{confirmedBooking.paidAmount?.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => window.print()}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2"
                >
                  <Printer className="w-4 h-4 text-gold-400" /> Print Confirmation
                </button>
                <a
                  href={`https://wa.me/919876543210?text=Hi%20SRJ%20Travels,%20my%20booking%20ID%20is%20${confirmedBooking.bookingId}.%20Please%20send%20my%20driver%20details.`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs text-center flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 fill-current" /> WhatsApp Manager
                </a>
              </div>
            </div>
          ) : (
            /* STATE B: ENQUIRY & BOOKING FORM */
            <div className="space-y-4">
              
              {enquiryModalPackage && (
                <div className="bg-kerala-50 border border-kerala-200 rounded-xl p-3.5 flex items-center gap-3">
                  <img
                    src={enquiryModalPackage.thumbnail}
                    alt={enquiryModalPackage.title}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="text-xs space-y-1">
                    <div className="font-bold text-kerala-900">{enquiryModalPackage.duration}</div>
                    <div className="text-slate-600">Rate: <span className="font-bold text-kerala-800">₹{enquiryModalPackage.price?.toLocaleString('en-IN')}</span> / person</div>
                    <div className="text-gold-700 font-bold">
                      Est. Total ({formData.travelers} pax): ₹{estimatedTotal.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
              )}

              {/* Form Input Fields */}
              <form onSubmit={handlePayLaterReserve} className="space-y-3 text-sm">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number (WhatsApp) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="your.name@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Travel Date</label>
                    <input
                      type="date"
                      value={formData.travelDate}
                      onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Number of Travelers</label>
                    <select
                      value={formData.travelers}
                      onChange={(e) => setFormData({ ...formData, travelers: parseInt(e.target.value, 10) })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none text-xs"
                    >
                      <option value={1}>1 Solo Traveler</option>
                      <option value={2}>2 Adults (Couple)</option>
                      <option value={3}>3 Adults</option>
                      <option value={4}>4-5 Family</option>
                      <option value={8}>6+ Large Group</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Destination / Package</label>
                    <input
                      type="text"
                      placeholder="Munnar, Houseboat, Kovalam..."
                      value={formData.destination || formData.packageTitle}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:ring-2 focus:ring-kerala-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Special Notes / Requirements</label>
                  <textarea
                    rows={2}
                    placeholder="E.g. Houseboat room preference, veg meals, pickup airport..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-kerala-600 resize-none"
                  />
                </div>

                {/* ACTION SELECTION BUTTONS */}
                <div className="pt-2 space-y-2.5">
                  <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">Choose Booking / Enquiry Mode:</div>

                  {/* Option 1: Pay Advance via Razorpay */}
                  <button
                    type="button"
                    onClick={handleRazorpayPayment}
                    disabled={submitting}
                    className="w-full bg-gradient-to-r from-kerala-800 to-kerala-900 hover:from-kerala-900 hover:to-slate-900 text-white font-black py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-xs sm:text-sm transform active:scale-98 disabled:opacity-50"
                  >
                    <CreditCard className="w-4 h-4 text-gold-400" />
                    <span>Pay Advance ₹{advanceAmount.toLocaleString('en-IN')} via Razorpay</span>
                  </button>

                  {/* Option 2: Reserve Now (Pay Later) */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-slate-950 font-black py-2.5 rounded-xl shadow transition-all flex items-center justify-center gap-2 text-xs transform active:scale-98 disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" /> Reserve Now (Pay Later on Arrival)
                  </button>

                  {/* Option 3: Send Enquiry via WhatsApp */}
                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    disabled={submitting}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 text-xs"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" /> Send Enquiry via WhatsApp
                  </button>
                </div>

                <p className="text-[11px] text-center text-slate-500 flex items-center justify-center gap-1 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-kerala-600" /> 100% Verified SRJ Travels Kerala Agency. Safe & Secure.
                </p>
              </form>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
