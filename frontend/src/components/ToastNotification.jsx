import React from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ToastNotification() {
  const { toast } = useApp();

  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div className="fixed top-20 right-4 z-50 animate-bounceIn max-w-sm w-full">
      <div
        className={`p-4 rounded-2xl shadow-xl border flex items-start gap-3 backdrop-blur-md ${
          isSuccess
            ? 'bg-kerala-900/95 text-white border-kerala-700'
            : 'bg-red-900/95 text-white border-red-700'
        }`}
      >
        {isSuccess ? (
          <CheckCircle className="w-5 h-5 text-gold-400 mt-0.5 flex-shrink-0" />
        ) : (
          <AlertCircle className="w-5 h-5 text-red-300 mt-0.5 flex-shrink-0" />
        )}
        <div className="text-xs font-semibold leading-relaxed flex-1">
          {toast.message}
        </div>
      </div>
    </div>
  );
}
