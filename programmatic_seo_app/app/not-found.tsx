import Link from 'next/link';
import { Home, Mail, Phone } from 'lucide-react';

export const metadata = {
  title: 'Page Not Found – Stoic Home Care',
  description: 'The page you are looking for does not exist or has been moved.',
};

export default function NotFound() {
  return (
    <section className="mt-[76px] min-h-[70vh] flex items-center justify-center bg-[#f8fbff] py-16 px-4">
      <div className="max-w-lg w-full bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-[#e2e8f0] text-center">
        <div className="text-7xl sm:text-8xl font-black text-[#0CB8C9] leading-none mb-3">404</div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f2240] mb-4">
          Oops! Page Not Found
        </h1>
        <p className="text-base sm:text-lg text-[#6b82a3] mb-8 leading-relaxed">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold text-white bg-gradient-to-r from-[#0CB8C9] to-[#1D9E75] shadow-lg hover:opacity-95 transition-opacity"
          >
            <Home className="w-4 h-4" /> Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold text-[#0f2240] bg-white border border-[#e2e8f0] shadow-sm hover:bg-[#f8fbff] transition-colors"
          >
            <Mail className="w-4 h-4" /> Contact Us
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 text-sm text-[#6b82a3]">
          Need urgent patient care? Call{' '}
          <a href="tel:+917668232867" className="inline-flex items-center gap-1 font-bold text-[#1a3a6b] hover:underline">
            <Phone className="w-3.5 h-3.5" /> +91 76682 32867
          </a>
        </div>
      </div>
    </section>
  );
}
