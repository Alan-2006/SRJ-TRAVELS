import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919876543210?text=Hello%20SRJ%20Travels,%20I%20am%20interested%20in%20Kerala%20Tour%20Packages%20and%20Cab%20Booking."
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2 group transition-all duration-300 transform hover:scale-110 border-2 border-white"
      title="Chat with SRJ Travels on WhatsApp"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 fill-current" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap text-xs font-bold pr-1">
        Need Help? Chat Live
      </span>
    </a>
  );
}
