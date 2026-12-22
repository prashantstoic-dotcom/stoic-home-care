import { getSeoPage, getQnA, getReviewsBySlug, getPagesByLocation, getLinkDictionary } from '@/lib/supabase';
import { ScarcityEngine } from '@/lib/scarcity';
import { AutoLinker } from '@/lib/autolinker';
import { generateMedicalSchema } from '@/lib/schemaGenerator';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import HomeEnquiryForm from '@/components/HomeEnquiryForm';
import {
  MapPin,
  CalendarCheck,
  Phone,
  MessageCircle,
  ChevronRight,
  CheckCircle,
  ShieldCheck,
  Star,
  MessageSquare,
  Plus,
  User,
  CheckCircle2,
  ArrowRight,
  ClipboardList,
} from 'lucide-react';

export const revalidate = 3600;

const WA_NUMBER = '917668232867';
const waLink = (msg: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

export async function generateStaticParams() {
  const { getAllSeoPages } = await import('@/lib/supabase');
  const pages = await getAllSeoPages();
  return pages.map((page: any) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const seoData = await getSeoPage(params.slug);
  if (!seoData) return { title: 'Service Not Found' };

  const ogImage = seoData.image_url || '/images/clinic_03.jpg';

  return {
    title: seoData.page_title || 'Expert Home Care Services',
    description: seoData.meta_desc || '',
    alternates: { canonical: `/service/${params.slug}` },
    openGraph: {
      title: seoData.page_title || 'Expert Home Care Services',
      description: seoData.meta_desc || '',
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: seoData.page_title || 'Expert Home Care Services',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoData.page_title || 'Expert Home Care Services',
      description: seoData.meta_desc || '',
      images: [ogImage],
    },
  };
}

export default async function ServiceLandingPage({ params }: { params: { slug: string } }) {
  const seoData = await getSeoPage(params.slug);
  if (!seoData) {
    notFound();
  }

  const h1Title = seoData.h1_title || seoData.page_title;
  const heroSub = seoData.hero_subtitle || '';
  let htmlBody = seoData.content_html || '';
  const location = seoData.location || 'Delhi NCR';
  const category = seoData.category || 'Service';
  const categorySlug = category.toLowerCase().trim().replace(/\s+/g, '-');
  const locationSlug = location.toLowerCase().trim().replace(/\s+/g, '-');
  const heroImage = seoData.image_url || '/images/clinic_03.jpg';

  // 1. Scarcity & Urgency
  const liveInventory = ScarcityEngine.getLiveInventory(location, category);
  const urgencyMessage = ScarcityEngine.getUrgencyMessage(liveInventory, location, category);

  // 2. SEO Content processing
  const altSuffix = `${h1Title} in ${location}`;
  htmlBody = AutoLinker.optimizeImages(htmlBody, altSuffix);

  const dictionary = await getLinkDictionary();
  htmlBody = AutoLinker.linkify(htmlBody, dictionary);
  htmlBody = AutoLinker.generateTOC(htmlBody);

  // 3. Schema Data
  const serviceId = `https://stoiccare.in/#service-${params.slug}`;
  const customSchema: any[] = [
    {
      '@context': 'https://schema.org/',
      '@type': 'Service',
      '@id': serviceId,
      serviceType: h1Title,
      provider: {
        '@id': 'https://stoiccare.in/#organization',
        '@type': 'MedicalBusiness',
        name: 'Stoic Home Care',
      },
      areaServed: {
        '@type': 'City',
        name: location,
      },
      description: seoData.meta_desc || '',
      offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/LimitedAvailability',
        inventoryLevel: {
          '@type': 'QuantitativeValue',
          value: liveInventory,
        },
        priceCurrency: 'INR',
        price: '999',
      },
    },
  ];

  const [qna, reviews, relatedPages] = await Promise.all([
    getQnA(location, category),
    getReviewsBySlug(params.slug),
    getPagesByLocation(location),
  ]);

  if (qna.length > 0) {
    customSchema.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `https://stoiccare.in/#faq-${params.slug}`,
      about: { '@id': serviceId },
      mainEntity: qna.map((q: any) => ({
        '@type': 'Question',
        name: q.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: q.answer,
        },
      })),
    });
  }

  if (reviews.length > 0) {
    const reviewSchemas = reviews.map((rev: any) => ({
      '@context': 'https://schema.org',
      '@type': 'Review',
      itemReviewed: { '@type': 'Service', name: h1Title },
      author: { '@type': 'Person', name: rev.reviewer_name },
      reviewRating: { '@type': 'Rating', ratingValue: rev.rating, bestRating: '5' },
      reviewBody: rev.review_text,
    }));
    customSchema.push(...reviewSchemas);
  }

  // BreadcrumbList Schema
  customSchema.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://stoiccare.in/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: category,
        item: `https://stoiccare.in/category/${categorySlug}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: location,
        item: `https://stoiccare.in/location/${locationSlug}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: h1Title,
        item: `https://stoiccare.in/service/${params.slug}`,
      },
    ],
  });

  // Inject Knowledge Graph / E-E-A-T Medical Schema
  customSchema.push(
    generateMedicalSchema(
      h1Title,
      `https://stoiccare.in/service/${params.slug}`,
      seoData.meta_desc || ''
    )
  );

  const filteredRelated = (relatedPages || []).filter((rp: any) => rp.slug !== params.slug);
  const serviceWaHref = waLink(
    `Hello Stoic Home Care, I need ${h1Title} in ${location}. Please share staff details and rates.`
  );

  const benefits = [
    '12-Hour & 24-Hour Duty Shifts',
    'Police-Verified & Trained Staff',
    `Same-Day Placement in ${location}`,
    'Transparent Rates Starting ₹1,100/day',
    '24/7 Care Coordinator Support',
    'Replacement Guarantee',
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(customSchema) }}
      />

      {/* ══ HERO SECTION (matches normal subpages) ══ */}
      <header
        className="w-full bg-gradient-to-br from-[#0f2240] via-[#1a3a6b] to-[#1a3a6b] text-white py-12 md:py-20 relative overflow-hidden mt-[76px]"
        aria-label="Service Page Hero"
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#4ecdc4]/10 blur-[90px] rounded-full pointer-events-none" aria-hidden="true"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#2196d3]/15 blur-[90px] rounded-full pointer-events-none" aria-hidden="true"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#4ecdc4] uppercase tracking-wider bg-white/10 px-3.5 py-1.5 rounded-full border border-white/20">
                  <MapPin className="w-4 h-4" /> Available in {location}
                </span>
                <Link
                  href={`/category/${categorySlug}`}
                  className="inline-flex items-center text-xs sm:text-sm font-semibold text-blue-100 bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-full border border-white/15 transition-colors"
                >
                  {category}
                </Link>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 leading-tight text-white">
                {h1Title}
              </h1>

              {heroSub && (
                <p className="text-lg text-blue-100 max-w-2xl mb-5 leading-relaxed">
                  {heroSub}
                </p>
              )}

              <div className="inline-flex items-center gap-2.5 bg-red-500/15 border border-red-400/30 rounded-full px-4 py-2 mb-7">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                </span>
                <span className="text-red-100 font-semibold text-sm">{urgencyMessage}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={serviceWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-white bg-[#25D366] shadow-lg hover:bg-[#20ba59] transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
                </a>
                <a
                  href="tel:+917668232867"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-[#0f2240] bg-gradient-to-r from-[#4ecdc4] to-[#2196d3] shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
                >
                  <Phone className="w-5 h-5" /> Call +91 76682 32867
                </a>
                <Link
                  href={`/contact?service=${encodeURIComponent(h1Title)}&city=${encodeURIComponent(location)}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-white border-2 border-white/40 hover:bg-white/10 transition-colors"
                >
                  <CalendarCheck className="w-5 h-5" /> Book Now
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
                <Image
                  src={heroImage}
                  alt={h1Title}
                  width={600}
                  height={400}
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="w-full h-[260px] sm:h-[340px] object-cover"
                />
                <div className="absolute left-3 bottom-3 right-3 sm:left-4 sm:bottom-4 sm:right-auto rounded-xl bg-white/95 px-4 py-2.5 shadow-lg">
                  <div className="text-sm font-extrabold text-[#0f2240]">
                    Verified Home Care in {location}
                  </div>
                  <div className="text-xs font-semibold text-[#6b82a3]">
                    Starting from ₹1,100/day · 12-Hour &amp; 24-Hour Duty
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ══ MAIN CONTENT + SIDEBAR ══ */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[#6b82a3]">
            <Link href="/" className="hover:text-[#1a3a6b] font-medium transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
            <Link
              href={`/category/${categorySlug}`}
              className="hover:text-[#1a3a6b] font-medium transition-colors"
            >
              {category}
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
            <Link
              href={`/location/${locationSlug}`}
              className="hover:text-[#1a3a6b] font-medium transition-colors"
            >
              {location}
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="font-semibold text-[#0f2240]" aria-current="page">
              {h1Title}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8">
              <article
                className="seo-content-block bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-[#e2e8f0]"
                dangerouslySetInnerHTML={{ __html: htmlBody }}
              />
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="bg-[#fffaf3] border border-amber-200/80 rounded-3xl p-6 shadow-sm">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-3">
                  Starting from ₹1,100/day · पारदर्शी दरें
                </span>
                <h2 className="text-xl font-extrabold text-[#0f2240] mb-2">
                  Book {category} in {location}
                </h2>
                <p className="text-sm text-[#354a6b] mb-5">
                  Speak with our care coordinator to match the right verified staff for your patient at home.
                </p>

                <ul className="space-y-3 mb-6">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm font-semibold text-[#0f2240]">
                      <CheckCircle className="w-4 h-4 text-[#25a85a] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-3">
                  <a
                    href={serviceWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-[#25D366] px-4 py-3 font-bold text-white shadow-md hover:bg-[#20ba59] transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" /> WhatsApp for Rates
                  </a>
                  <a
                    href="tel:+917668232867"
                    className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-[#1a3a6b] px-4 py-3 font-bold text-white shadow-md hover:bg-[#0f2240] transition-colors"
                  >
                    <Phone className="w-5 h-5" /> Call +91 76682 32867
                  </a>
                </div>
              </div>

              <div className="bg-[#f8fbff] border border-[#e2e8f0] rounded-3xl p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1a3a6b] to-[#2196d3] flex items-center justify-center text-white shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0f2240] mb-1">Need Immediate Assistance?</h3>
                  <p className="text-sm text-[#6b82a3] mb-3">
                    Our coordinators in {location} are available 24/7 to help you.
                  </p>
                  <Link
                    href={`/location/${locationSlug}`}
                    className="text-sm font-bold text-[#2196d3] hover:underline inline-flex items-center gap-1"
                  >
                    View all services in {location} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ══ LIVE CUSTOMER REVIEWS ══ */}
      {reviews.length > 0 && (
        <section className="py-16 bg-[#f4f8ff]">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center text-sm font-bold text-[#2196d3] uppercase tracking-wider mb-3 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                <MessageCircle className="w-4 h-4 mr-2" /> Patient Stories
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f2240] mb-3">What Our Clients Say</h2>
              <p className="text-[#6b82a3]">Real experiences from families who trusted Stoic Home Care.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.slice(0, 3).map((review: any, i: number) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 flex flex-col h-full"
                >
                  <div className="flex text-[#F5B041] mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-5 h-5 ${idx < parseInt(review.rating, 10) ? 'fill-current' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <p className="text-[#354a6b] italic mb-6 flex-grow">&quot;{review.review_text}&quot;</p>
                  <div className="flex items-center pt-5 border-t border-gray-100 mt-auto">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1a3a6b] to-[#0CB8C9] text-white flex items-center justify-center font-bold mr-3 shrink-0">
                      {(review.reviewer_name || 'S').charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0f2240] text-base">{review.reviewer_name}</h4>
                      <div className="text-[#6b82a3] text-xs flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {review.location}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══ LOCAL COMMUNITY Q&A ══ */}
      <section className="py-16 bg-[#f8fbff] border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 max-w-4xl mx-auto">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#0f2240] mb-2">
                Community Q&amp;A — {location}
              </h2>
              <p className="text-[#6b82a3]">
                Common questions about {category} answered by our experts and local community.
              </p>
            </div>
            <Link
              href={`/contact?service=${encodeURIComponent(h1Title)}&city=${encodeURIComponent(location)}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border-2 border-[#0CB8C9] text-[#1a3a6b] font-bold hover:bg-[#0CB8C9] hover:text-white transition-colors shrink-0"
            >
              <MessageSquare className="w-4 h-4" /> Ask a Question
            </Link>
          </div>

          <div className="max-w-4xl mx-auto">
            {qna.length > 0 ? (
              <div className="space-y-4">
                {qna.map((q: any, i: number) => (
                  <details
                    key={i}
                    open={i === 0}
                    className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden [&::-webkit-details-marker]:hidden"
                  >
                    <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-bold text-[#0f2240] hover:text-[#1a3a6b] transition-colors text-lg">
                      <span>{q.question}</span>
                      <Plus className="w-5 h-5 text-[#6b82a3] group-open:rotate-45 transition-transform shrink-0 ml-4" />
                    </summary>
                    <div className="px-6 pb-6 pt-0 text-[#354a6b] leading-relaxed">
                      <div className="space-y-2">
                        {String(q.answer || '').split('\n').map((line: string, lidx: number) => (
                          <p key={lidx}>{line}</p>
                        ))}
                      </div>
                      <div className="mt-4 pt-3 border-t border-gray-100 text-xs text-[#6b82a3] flex flex-wrap items-center gap-4">
                        <span className="inline-flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5" /> Asked by {q.asker_name}
                        </span>
                        {q.is_expert_answered && (
                          <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Expert Answered
                          </span>
                        )}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            ) : (
              <div className="text-center p-10 bg-white rounded-3xl shadow-sm border border-[#e2e8f0]">
                <MessageSquare className="w-10 h-10 text-[#0CB8C9] mx-auto mb-3" />
                <h3 className="text-xl font-bold text-[#0f2240] mb-2">No questions yet for {location}</h3>
                <p className="text-[#6b82a3] mb-6">
                  Have a question about {category} in {location}? Our care coordinators are ready to help.
                </p>
                <Link
                  href={`/contact?service=${encodeURIComponent(h1Title)}&city=${encodeURIComponent(location)}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#1a3a6b] to-[#2196d3] text-white font-bold shadow-md hover:opacity-95 transition-opacity"
                >
                  Ask Now <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══ RELATED SERVICES ══ */}
      {filteredRelated.length > 0 && (
        <section className="py-16 bg-white border-t border-gray-100">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-3xl font-extrabold text-[#0f2240] mb-3">
                Other Services in {location}
              </h2>
              <p className="text-[#6b82a3]">
                Explore more top-rated home care solutions available in your area.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRelated.slice(0, 6).map((rp: any) => (
                <article
                  key={rp.slug}
                  className="bg-[#f8fbff] rounded-2xl p-6 border border-[#e2e8f0] hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="mb-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#0CB8C9]/10 text-[#0e7490]">
                      {rp.category || 'Home Care'}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0f2240] mb-3 leading-snug flex-grow">
                    <Link href={`/service/${rp.slug}`} className="hover:text-[#2196d3] transition-colors">
                      {rp.page_title}
                    </Link>
                  </h3>
                  <Link
                    href={`/service/${rp.slug}`}
                    className="mt-4 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl border border-[#2196d3] text-[#1a3a6b] font-bold text-sm hover:bg-[#1a3a6b] hover:text-white hover:border-[#1a3a6b] transition-colors"
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link
                href={`/location/${locationSlug}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white bg-gradient-to-r from-[#1a3a6b] to-[#2196d3] shadow-lg hover:shadow-xl transition-all"
              >
                Explore All Services in {location} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ══ ENQUIRY FORM ══ */}
      <section className="py-16 lg:py-20 bg-[#f8fbff] border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center text-sm font-bold text-[#2196d3] uppercase tracking-wider mb-3 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                <ClipboardList className="w-4 h-4 mr-2" /> Talk to Us
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f2240] mb-4">
                Ready to Book in {location}?
              </h2>
              <div className="w-20 h-1.5 bg-gradient-to-r from-[#1a3a6b] to-[#4ecdc4] rounded-full mb-6"></div>
              <p className="text-lg text-[#6b82a3] mb-8">
                Fill the form and our care coordinator will call you back within 1 hour with staff availability and rates.
              </p>

              <div className="space-y-4">
                <div className="flex items-start p-5 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <div className="w-12 h-12 bg-blue-50 text-[#2196d3] rounded-xl flex items-center justify-center mr-4 shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-[#0f2240] text-lg mb-0.5">Call Us</div>
                    <a href="tel:+917668232867" className="text-[#354a6b] font-semibold text-lg hover:text-[#2196d3]">
                      +91 76682 32867
                    </a>
                    <div className="text-[#6b82a3] text-sm mt-0.5">Phone and WhatsApp, 7 days a week</div>
                  </div>
                </div>

                <div className="flex items-start p-5 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <div className="w-12 h-12 bg-green-50 text-[#25D366] rounded-xl flex items-center justify-center mr-4 shrink-0">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-[#0f2240] text-lg mb-0.5">WhatsApp</div>
                    <a
                      href={serviceWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2196d3] font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      Chat with us directly <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HomeEnquiryForm defaultCity={location} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
