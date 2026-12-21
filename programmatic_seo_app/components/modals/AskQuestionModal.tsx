"use client";

import { useState, useEffect } from 'react';
import { submitQnaRequest } from '@/lib/actions';
import { Send, CheckCircle, MessageSquare, Loader2, X } from 'lucide-react';

export default function AskQuestionModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const handleOpen = (e: any) => {
      setLocation(e.detail?.location || '');
      setCategory(e.detail?.category || '');
      setSuccess(false);
      setErrorMsg('');
      setIsOpen(true);
      document.body.style.overflow = 'hidden';
    };

    window.addEventListener('open-ask-modal', handleOpen);
    return () => window.removeEventListener('open-ask-modal', handleOpen);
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
    formData.append('location', location);
    formData.append('category', category);

    const result = await submitQnaRequest(formData);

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
      aria-labelledby="askModalTitle"
      onClick={closeModal}
    >
      <div
        className="relative w-full max-w-[500px] max-h-[93vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-8 shadow-2xl"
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
          <div className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-[#20c997] to-[#1a3a6b] text-white flex items-center justify-center">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div className="pr-8">
            <h3 id="askModalTitle" className="text-xl font-bold text-[#0f2240]">Ask the Experts</h3>
            <p className="text-xs sm:text-sm text-[#6b82a3]">
              What would you like to know about {category} in {location}?
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-4">
            <label htmlFor="askerName" className="block text-xs font-semibold text-[#0f2240] mb-1">
              Your Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              id="askerName"
              name="asker_name"
              className="w-full rounded-xl border border-gray-200 bg-[#f8fbff] px-3.5 py-2.5 text-sm outline-none focus:border-[#0CB8C9]"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="mb-5">
            <label htmlFor="questionText" className="block text-xs font-semibold text-[#0f2240] mb-1">
              Your Question <span className="text-red-600">*</span>
            </label>
            <textarea
              id="questionText"
              name="question"
              className="w-full rounded-xl border border-gray-200 bg-[#f8fbff] px-3.5 py-2.5 text-sm outline-none focus:border-[#0CB8C9]"
              rows={3}
              placeholder="Type your question here..."
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl font-bold text-white bg-[#1a3a6b] shadow-md hover:bg-[#0f2240] transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Submitting…
              </>
            ) : (
              <>
                <Send className="w-4 h-4" /> Submit Question
              </>
            )}
          </button>

          {success && (
            <div className="flex items-center justify-center gap-2 mt-4 p-3 rounded-xl bg-green-50 text-green-800 border border-green-200 text-sm">
              <CheckCircle className="w-5 h-5 shrink-0" />
              <span>Question submitted successfully. We&apos;ll reply soon!</span>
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
