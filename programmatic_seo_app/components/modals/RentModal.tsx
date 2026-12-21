"use client";

import { useState, useEffect } from 'react';
import { submitRentalRequest } from '@/lib/actions';
import { Ambulance, Send, CheckCircle, Loader2, X } from 'lucide-react';

export default function RentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [equipName, setEquipName] = useState('');
  const [equipId, setEquipId] = useState(0);

  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const handleOpen = (e: any) => {
      setEquipName(e.detail?.equipName || '');
      setEquipId(e.detail?.equipId || 0);
      setSuccess(false);
      setErrorMsg('');
      setIsOpen(true);
      document.body.style.overflow = 'hidden';
    };

    window.addEventListener('open-rent-modal', handleOpen);
    return () => window.removeEventListener('open-rent-modal', handleOpen);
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
    formData.append('equipment_name', equipName);
    formData.append('equipment_id', equipId.toString());

    const result = await submitRentalRequest(formData);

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
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-[#0a1432]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rentModalTitle"
      onClick={closeModal}
    >
      <div
        className="relative w-full max-w-[560px] max-h-[92vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-8 shadow-2xl"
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

        <div className="flex items-center gap-3 pb-4 mb-5 border-b border-gray-100">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1a3a6b] to-[#0CB8C9] text-white flex items-center justify-center shrink-0">
            <Ambulance className="w-6 h-6" />
          </div>
          <div className="pr-8">
            <h3 id="rentModalTitle" className="text-xl font-bold text-[#1a3a6b]">Rent Equipment</h3>
            <p className="text-sm font-semibold text-[#0CB8C9]">{equipName}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="rentName" className="block text-xs font-semibold text-[#0f2240] mb-1">
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                id="rentName"
                name="name"
                className="w-full rounded-xl border border-gray-200 bg-[#f8fbff] px-3.5 py-2.5 text-sm outline-none focus:border-[#0CB8C9]"
                placeholder="Patient / Contact name"
                required
              />
            </div>
            <div>
              <label htmlFor="rentPhone" className="block text-xs font-semibold text-[#0f2240] mb-1">
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                id="rentPhone"
                name="phone"
                className="w-full rounded-xl border border-gray-200 bg-[#f8fbff] px-3.5 py-2.5 text-sm outline-none focus:border-[#0CB8C9]"
                placeholder="+91 XXXXX XXXXX"
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="rentEmail" className="block text-xs font-semibold text-[#0f2240] mb-1">
              Email Address
            </label>
            <input
              type="email"
              id="rentEmail"
              name="email"
              className="w-full rounded-xl border border-gray-200 bg-[#f8fbff] px-3.5 py-2.5 text-sm outline-none focus:border-[#0CB8C9]"
              placeholder="you@example.com"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="rentRentalPeriod" className="block text-xs font-semibold text-[#0f2240] mb-1">
              Rental Duration
            </label>
            <select
              id="rentRentalPeriod"
              name="rental_period"
              className="w-full rounded-xl border border-gray-200 bg-[#f8fbff] px-3.5 py-2.5 text-sm outline-none focus:border-[#0CB8C9]"
            >
              <option value="">Select duration</option>
              <option value="1 Week">1 Week</option>
              <option value="2 Weeks">2 Weeks</option>
              <option value="1 Month">1 Month</option>
              <option value="2 Months">2 Months</option>
              <option value="3 Months">3 Months</option>
              <option value="6 Months">6 Months</option>
              <option value="To be discussed">To be discussed</option>
            </select>
          </div>

          <div className="mb-5">
            <label htmlFor="rentMessage" className="block text-xs font-semibold text-[#0f2240] mb-1">
              Address / Additional Notes
            </label>
            <textarea
              id="rentMessage"
              name="message"
              className="w-full rounded-xl border border-gray-200 bg-[#f8fbff] px-3.5 py-2.5 text-sm outline-none focus:border-[#0CB8C9]"
              rows={3}
              placeholder="Your delivery address, special requirements, doctor's advice…"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-[#1a3a6b] to-[#0CB8C9] shadow-md hover:opacity-95 transition-opacity flex items-center justify-center gap-2 disabled:opacity-70"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Submitting…
              </>
            ) : (
              <>
                <Send className="w-4 h-4" /> Submit Rental Request
              </>
            )}
          </button>

          {success && (
            <div className="flex items-center gap-3 mt-4 p-3 rounded-xl bg-green-50 text-green-800 border border-green-200 text-sm">
              <CheckCircle className="w-5 h-5 shrink-0" />
              <div>
                <strong className="block">Request Received!</strong>
                <span>Our team will call you within 1 hour to confirm your rental.</span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="mt-4 p-3 rounded-xl bg-red-50 text-red-700 border border-red-200 text-sm">
              {errorMsg}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
