"use client";

import { useState, useEffect } from 'react';
import { bookServiceRequest } from '@/lib/actions';
import {
  Shield,
  Zap,
  Lock,
  CalendarCheck,
  CheckCircle,
  Phone,
  Stethoscope,
  Loader2,
  X,
} from 'lucide-react';

export default function BookServiceModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceName, setServiceName] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const handleOpen = (e: any) => {
      setServiceName(e.detail?.serviceName || '');
      setSuccess(false);
      setErrorMsg('');
      setIsOpen(true);
      document.body.style.overflow = 'hidden';
    };

    window.addEventListener('open-book-modal', handleOpen);
    return () => window.removeEventListener('open-book-modal', handleOpen);
  }, []);

  const closeModal = () => {
    setIsOpen(false);
    document.body.style.overflow = '';
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    formData.append('service_name', serviceName);

    const result = await bookServiceRequest(formData);

    if (result.success) {
      setSuccess(true);
      (e.target as HTMLFormElement).reset();
      window.location.href = '/thank-you';
    } else {
      setErrorMsg(result.message);
    }

    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-[#08122d]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bsmTitle"
      onClick={closeModal}
    >
      <div
        className="relative w-full max-w-[600px] max-h-[93vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#f0f4ff] text-[#1a3a6b] flex items-center justify-center hover:bg-red-50 hover:text-red-600 transition-colors"
          onClick={closeModal}
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-4 pb-4 mb-5 border-b-2 border-[#f0f4ff]">
          <div className="w-13 h-13 shrink-0 rounded-2xl bg-gradient-to-br from-[#1a3a6b] to-[#0CB8C9] text-white flex items-center justify-center">
            <Stethoscope className="w-6 h-6" />
          </div>
          <div className="pr-8">
            <h3 id="bsmTitle" className="text-xl font-bold text-[#0f2240]">Book a Service</h3>
            <p className="text-sm text-[#6b82a3]">
              Fill in your details and we&apos;ll confirm within 1 hour
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5 mb-5">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-blue-200 bg-[#f8faff]">
            <Shield className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-[#1e3a8a]">Verified Pros</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-teal-200 bg-[#f0fdfa]">
            <Zap className="w-4 h-4 text-teal-600" />
            <span className="text-xs font-bold text-[#134e4a]">Fast 1-Hr Callback</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-green-200 bg-[#f0fdf4]">
            <Lock className="w-4 h-4 text-green-600" />
            <span className="text-xs font-bold text-[#14532d]">100% Secure</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="bsmName" className="block text-xs font-semibold text-[#0f2240] mb-1">
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                id="bsmName"
                name="name"
                className="w-full rounded-xl border border-gray-200 bg-[#f8fbff] px-3.5 py-2.5 text-sm outline-none focus:border-[#0CB8C9]"
                placeholder="Patient / Contact name"
                required
              />
            </div>
            <div>
              <label htmlFor="bsmPhone" className="block text-xs font-semibold text-[#0f2240] mb-1">
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                id="bsmPhone"
                name="phone"
                className="w-full rounded-xl border border-gray-200 bg-[#f8fbff] px-3.5 py-2.5 text-sm outline-none focus:border-[#0CB8C9]"
                placeholder="+91 XXXXX XXXXX"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="bsmEmail" className="block text-xs font-semibold text-[#0f2240] mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="bsmEmail"
                name="email"
                className="w-full rounded-xl border border-gray-200 bg-[#f8fbff] px-3.5 py-2.5 text-sm outline-none focus:border-[#0CB8C9]"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="bsmCity" className="block text-xs font-semibold text-[#0f2240] mb-1">
                City / Area <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                id="bsmCity"
                name="city"
                className="w-full rounded-xl border border-gray-200 bg-[#f8fbff] px-3.5 py-2.5 text-sm outline-none focus:border-[#0CB8C9]"
                placeholder="e.g. Noida, Greater Noida"
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="bsmMessage" className="block text-xs font-semibold text-[#0f2240] mb-1">
              Address / Additional Notes
            </label>
            <textarea
              id="bsmMessage"
              name="message"
              className="w-full rounded-xl border border-gray-200 bg-[#f8fbff] px-3.5 py-2.5 text-sm outline-none focus:border-[#0CB8C9]"
              rows={3}
              placeholder="Full address, preferred timing, medical condition details…"
            ></textarea>
          </div>

          <div className="flex items-center gap-2.5 mb-5 p-3 rounded-xl bg-[#f0fdfa] border border-[#0CB8C9]/30">
            <CheckCircle className="w-5 h-5 text-[#0CB8C9] shrink-0" />
            <span className="font-semibold text-sm text-[#1a3a6b]">
              {serviceName || 'No service selected'}
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-[#1a3a6b] to-[#0CB8C9] shadow-lg hover:opacity-95 transition-opacity flex items-center justify-center gap-2 disabled:opacity-70"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Submitting…
              </>
            ) : (
              <>
                <CalendarCheck className="w-5 h-5" /> Confirm Booking
              </>
            )}
          </button>

          {success && (
            <div className="flex items-center gap-3 mt-4 p-3 rounded-xl bg-green-50 text-green-800 border border-green-200 text-sm">
              <CheckCircle className="w-5 h-5 shrink-0" />
              <div>
                <strong className="block">Booking Confirmed!</strong>
                <span>Our care coordinator will call you within 1 hour.</span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="mt-4 p-3 rounded-xl bg-red-50 text-red-700 border border-red-200 text-sm">
              {errorMsg}
            </div>
          )}
        </form>

        <p className="text-center mt-5 pt-4 border-t border-gray-100 text-xs text-[#6b82a3]">
          <Phone className="w-3.5 h-3.5 inline mr-1" /> Prefer to call?{' '}
          <a href="tel:+917668232867" className="font-bold text-[#1a3a6b] hover:underline">
            +91 76682 32867
          </a>{' '}
          — Available 24/7
        </p>
      </div>
    </div>
  );
}
