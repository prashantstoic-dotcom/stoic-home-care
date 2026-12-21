import { getAllSeoPages } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import HomeEnquiryForm from '@/components/HomeEnquiryForm';
import {
  MapPin,
  ChevronRight,
  ArrowRight,
  Stethoscope,
  Phone,
  MessageCircle,
  ClipboardList,
} from 'lucide-react';

export const revalidate = 3600;

const CATEGORY_ALIASES: Record<string, string[]> = {
  'icu-setup': ['icu-nursing', 'icu-setup'],
  'home-nursing': ['nursing-care', 'icu-nursing', 'home-nursing'],
  'patient-care': ['elder-care', 'nursing-care', 'patient-care'],
  'oxygen-concentrator': ['oxygen-cylinder', 'medical-equipment', 'oxygen-concentrator'],
};

function toSlug(value: string): string {
  return value.toLowerCase().trim().replace(/\s+/g, '-');
}

function findCategoryPages(allPages: any[], rawSlug: string) {
  const catSlug = rawSlug.toLowerCase().trim();
  const aliasSlugs = CATEGORY_ALIASES[catSlug] || [catSlug];
  const categoryPages: any[] = [];
  let actualCategoryName = catSlug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());

  allPages.forEach((p: any) => {
    const c = p.category || '';
    const cSlug = toSlug(c);
    if (!cSlug) return;

    const matches = aliasSlugs.some((alias) => alias.includes(cSlug) || cSlug.includes(alias));
    if (matches) {
      categoryPages.push(p);
      actualCategoryName = c;
    }
  });

  return { categoryPages, actualCategoryName };
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const allPages = await getAllSeoPages();
  const { categoryPages, actualCategoryName } = findCategoryPages(allPages, params.slug);
  const catName = categoryPages.length > 0
    ? actualCategoryName
    : params.slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());

  return {
    title: `${catName} Services | Stoic Home Care Locations`,
    description: `Explore our top-rated ${catName} services across Delhi, Noida, Greater Noida, Gurgaon, Ghaziabad, and Faridabad. Professional home care you can trust.`,
    alternates: { canonical: `/category/${params.slug}` },
    openGraph: {
      title: `${catName} Services | Stoic Home Care Locations`,
      description: `Explore our top-rated ${catName} services across various cities. Professional home care you can trust.`,
      type: 'website',
      images: [
        {
          url: '/images/carousel-1.avif',
          width: 1200,
          height: 630,
          alt: `${catName} Services`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${catName} Services | Stoic Home Care Locations`,
      description: `Explore our top-rated ${catName} services across various cities. Professional home care you can trust.`,
      images: ['/images/carousel-1.avif'],
    },
  };
}

export default async function CategoryHubPage({ params }: { params: { slug: string } }) {
  const allPages = await getAllSeoPages();
  const { categoryPages, actualCategoryName } = findCategoryPages(allPages, params.slug);

  if (categoryPages.length === 0) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${actualCategoryName} Services | Stoic Home Care Locations`,
    description: `Explore our top-rated ${actualCategoryName} services across various cities. Professional home care you can trust.`,
    url: `https://stoiccare.in/category/${params.slug}`,
    hasPart: categoryPages.map((page: any) => ({
      '@type': 'WebPage',
      name: page.page_title,
      url: `https://stoiccare.in/service/${page.slug}`,
      description: page.meta_desc,
    })),
  };

  const breadcrumbJsonLd = {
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
        name: 'Services',
        item: 'https://stoiccare.in/services',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: actualCategoryName,
        item: `https://stoiccare.in/category/${params.slug}`,
      },
    ],
  };

  const waHref = `https://wa.me/917668232867?text=${encodeURIComponent(
    `Hello Stoic Home Care, I need ${actualCategoryName} services at home. Please share details and rates.`
  )}`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* ══ HERO SECTION (matches normal subpages) ══ */}
      <header
        className="w-full bg-gradient-to-br from-[#0f2240] via-[#1a3a6b] to-[#1a3a6b] text-white py-12 md:py-20 relative overflow-hidden mt-[76px]"
        aria-label="Category Silo Hero"
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#4ecdc4]/10 blur-[90px] rounded-full pointer-events-none" aria-hidden="true"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center text-sm font-bold text-[#4ecdc4] uppercase tracking-wider mb-4 bg-white/10 px-4 py-1.5 rounded-full border border-white/20">
            <Stethoscope className="w-4 h-4 mr-2" /> Specialized Category
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold mb-4 leading-tight text-white">
            {actualCategoryName} <span className="text-[#4ecdc4]">Services</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            Professional medical care delivered directly to your home across 50+ locations in Delhi NCR.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-white bg-[#25D366] shadow-lg hover:bg-[#20ba59] transition-all"
            >
              <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
            </a>
            <a
              href="tel:+917668232867"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-[#0f2240] bg-gradient-to-r from-[#4ecdc4] to-[#2196d3] shadow-lg hover:opacity-95 transition-all"
            >
              <Phone className="w-5 h-5" /> Call +91 76682 32867
            </a>
          </div>
        </div>
      </header>

      {/* ══ CATEGORY DIRECTORY GRID ══ */}
      <section className="py-16 bg-[#f8fbff]">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[#6b82a3]">
            <Link href="/" className="hover:text-[#1a3a6b] font-medium transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
            <Link href="/services" className="hover:text-[#1a3a6b] font-medium transition-colors">
              Services
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="font-semibold text-[#0f2240]" aria-current="page">
              {actualCategoryName}
            </span>
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryPages.map((page: any) => (
              <article
                key={page.slug}
                className="bg-white rounded-2xl p-6 shadow-md border border-[#e2e8f0] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#0CB8C9]/10 text-[#0e7490]">
                    <MapPin className="w-3.5 h-3.5" /> {page.location || 'Location'}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-[#0f2240] mb-2.5 leading-snug">
                  <Link href={`/service/${page.slug}`} className="hover:text-[#2196d3] transition-colors">
                    {page.page_title}
                  </Link>
                </h2>
                <p className="text-sm text-[#6b82a3] leading-relaxed mb-6 flex-grow line-clamp-3">
                  {page.meta_desc}
                </p>
                <Link
                  href={`/service/${page.slug}`}
                  className="mt-auto inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl border border-[#2196d3] text-[#1a3a6b] font-bold text-sm hover:bg-[#1a3a6b] hover:text-white hover:border-[#1a3a6b] transition-colors"
                >
                  View Details <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══ ENQUIRY FORM ══ */}
      <section className="py-16 lg:py-20 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center text-sm font-bold text-[#2196d3] uppercase tracking-wider mb-3 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              <ClipboardList className="w-4 h-4 mr-2" /> Book Service
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f2240] mb-3">
              Need {actualCategoryName}?
            </h2>
            <p className="text-lg text-[#6b82a3]">
              Fill the form below and our care coordinator will reach out to you within 1 hour to confirm availability in your area.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <HomeEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
