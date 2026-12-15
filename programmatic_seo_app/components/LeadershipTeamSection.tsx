import Link from 'next/link';
import {
  Users,
  GraduationCap,
  ShieldCheck,
  Briefcase,
  Phone,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { LEADERSHIP_FOUNDER, OPERATIONS_TEAM } from '@/lib/team-data';

export default function LeadershipTeamSection({
  showAboutLink = false,
}: {
  showAboutLink?: boolean;
}) {
  return (
    <section
      id="leadership-team"
      aria-labelledby="leadership-team-heading"
      className="scroll-mt-24 bg-[#fffaf3] py-16 lg:py-20 border-t border-b border-amber-100/80"
    >
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1a3a6b] uppercase tracking-wider mb-3 bg-white px-4 py-1.5 rounded-full border border-[#1a3a6b]/15 shadow-sm">
            <Users className="w-4 h-4 text-[#0CB8C9]" /> Leadership &amp; Operations Team
          </div>
          <h2
            id="leadership-team-heading"
            className="font-outfit text-3xl md:text-4xl font-extrabold text-[#0f2240] mb-3"
          >
            Who Runs Stoic Home Care
          </h2>
          <p className="text-base sm:text-lg font-semibold text-[#c2410c] mb-3" lang="hi">
            नेतृत्व और संचालन टीम — पारदर्शी जिम्मेदारी, भरोसेमंद सेवा
          </p>
          <p className="text-base sm:text-lg text-[#354a6b] leading-relaxed">
            Stoic Home Care (<strong>stoiccare.in</strong>) is led directly by our founder and a dedicated in-house operations team managing client coordination, care onboarding, billing clarity, and caregiver availability across Noida, Greater Noida, Ghaziabad, South Delhi, and Gurgaon.
          </p>
        </div>

        {/* Founder Spotlight Card */}
        <article className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-lg border-2 border-[#0CB8C9]/30 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="flex items-start gap-4 sm:gap-5">
              <div
                aria-hidden="true"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#1a3a6b] to-[#0CB8C9] text-white flex items-center justify-center font-extrabold text-2xl sm:text-3xl shrink-0 shadow-md"
              >
                {LEADERSHIP_FOUNDER.name.charAt(0)}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1a3a6b] text-white text-xs font-bold uppercase tracking-wide">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#4ecdc4]" />
                    {LEADERSHIP_FOUNDER.role}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                    <GraduationCap className="w-3.5 h-3.5" />
                    {LEADERSHIP_FOUNDER.qualificationLabel}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f2240] mb-1">
                  {LEADERSHIP_FOUNDER.name}
                  <span className="sr-only"> — {LEADERSHIP_FOUNDER.role}</span>
                </h3>
                <p className="text-sm font-semibold text-[#0CB8C9] mb-3">
                  {LEADERSHIP_FOUNDER.role} · Stoic Home Care
                </p>
                <p className="text-[#354a6b] text-base leading-relaxed max-w-3xl">
                  {LEADERSHIP_FOUNDER.summary}
                </p>
              </div>
            </div>

            <div className="lg:min-w-[260px] bg-[#f8fbff] rounded-2xl p-4 sm:p-5 border border-blue-100 shrink-0">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1a3a6b] mb-3 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-[#0CB8C9]" /> Key Responsibilities
              </div>
              <ul className="space-y-2 text-sm font-semibold text-[#0f2240]">
                {LEADERSHIP_FOUNDER.focusAreas.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0CB8C9] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* Operations & Coordination Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OPERATIONS_TEAM.map((member) => (
            <article
              key={member.id}
              className="bg-white rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col h-full"
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  aria-hidden="true"
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1a3a6b] to-[#2196d3] text-white flex items-center justify-center font-extrabold text-xl shrink-0 shadow-sm"
                >
                  {member.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <h3 className="text-xl font-extrabold text-[#0f2240]">
                      {member.name}
                      <span className="sr-only"> — {member.role}</span>
                    </h3>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                      <GraduationCap className="w-3.5 h-3.5" />
                      {member.qualification}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-[#0CB8C9] leading-snug">
                    {member.role}
                  </p>
                </div>
              </div>

              <p className="text-[#354a6b] text-sm sm:text-base leading-relaxed mb-5 flex-grow">
                {member.summary}
              </p>

              <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-2">
                {member.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#f8fbff] border border-blue-100 text-xs font-semibold text-[#1a3a6b]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Official Helpline & Verification Strip */}
        <div className="mt-8 rounded-2xl bg-[#0f2240] text-white p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-[#4ecdc4] uppercase tracking-wider mb-1">
              Official Contact · Stoic Home Care (stoiccare.in)
            </div>
            <p className="text-sm sm:text-base text-white/85">
              Speak directly with our coordination team for care requirements, staff verification, or billing support.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="tel:+917668232867"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0CB8C9] text-[#0f2240] font-bold text-sm hover:opacity-90 transition-opacity"
            >
              <Phone className="w-4 h-4" /> Helpline: +91 76682 32867
            </a>
            {showAboutLink && (
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                About Stoic Home Care <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
