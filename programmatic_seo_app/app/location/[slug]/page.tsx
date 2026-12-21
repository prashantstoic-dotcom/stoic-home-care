import { getAllSeoPages } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import HomeLandingTemplate from '@/components/HomeLandingTemplate';
import { buildDynamicLandingLocation, formatLocationName } from '@/lib/landing-locations';

export const revalidate = 3600;

const CITY_ALIASES: Record<string, string[]> = {
  gurugram: ['gurugram', 'gurgaon'],
  gurgaon: ['gurgaon', 'gurugram'],
};

function toSlug(value: string): string {
  return value.toLowerCase().trim().replace(/\s+/g, '-');
}

function filterPagesByLocationSlug(allPages: any[], rawSlug: string) {
  const citySlug = rawSlug.toLowerCase().trim();
  const acceptedSlugs = CITY_ALIASES[citySlug] || [citySlug];

  return allPages.filter((p: any) => {
    const loc = p.location || '';
    const locSlug = toSlug(loc);
    return acceptedSlugs.includes(locSlug);
  });
}

function resolveDisplayCityName(rawSlug: string, matchedPages: any[]): string {
  const cleanSlug = rawSlug.toLowerCase().trim();
  if (cleanSlug === 'gurugram') return 'Gurugram';
  const dbLocation = matchedPages[0]?.location;
  if (typeof dbLocation === 'string' && dbLocation.trim()) {
    return dbLocation.trim();
  }
  return formatLocationName(cleanSlug);
}

export async function generateStaticParams() {
  const pages = await getAllSeoPages();
  const locations = new Set(
    pages
      .map((p: any) => (p.location ? toSlug(p.location) : ''))
      .filter(Boolean)
  );
  if (locations.has('gurgaon')) {
    locations.add('gurugram');
  }
  return Array.from(locations).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const allPages = await getAllSeoPages();
  const matchedPages = filterPagesByLocationSlug(allPages, params.slug);
  const cityName = resolveDisplayCityName(params.slug, matchedPages);

  return {
    title: `Patient Attendant & Home Care Services in ${cityName} | Stoic Home Care`,
    description: `Verified male & female patient attendants, elderly caretakers, skilled nursing, physiotherapy and medical equipment rentals in ${cityName}. Same-day placement, 24/7 support.`,
    alternates: { canonical: `/location/${params.slug}` },
    openGraph: {
      title: `Patient Attendant & Home Care Services in ${cityName} | Stoic Home Care`,
      description: `Discover top-rated patient attendants, skilled nursing, physiotherapy, elder care, and medical equipment rentals in ${cityName}. 24/7 support available.`,
      type: 'website',
      images: [
        {
          url: '/images/hero-caretaker.webp',
          width: 1200,
          height: 1529,
          alt: `Home Care Services in ${cityName}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Patient Attendant & Home Care Services in ${cityName} | Stoic Home Care`,
      description: `Discover top-rated patient attendants, skilled nursing, physiotherapy, elder care, and medical equipment rentals in ${cityName}. 24/7 support available.`,
      images: ['/images/hero-caretaker.webp'],
    },
  };
}

export default async function LocationHubPage({ params }: { params: { slug: string } }) {
  const allPages = await getAllSeoPages();
  const locationPages = filterPagesByLocationSlug(allPages, params.slug);

  if (locationPages.length === 0) {
    notFound();
  }

  const cityName = resolveDisplayCityName(params.slug, locationPages);
  const customLocation = buildDynamicLandingLocation(params.slug, cityName);

  return (
    <HomeLandingTemplate
      customLocation={customLocation}
      locationServices={locationPages}
    />
  );
}
