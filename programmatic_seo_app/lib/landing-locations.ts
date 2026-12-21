import type { Metadata } from 'next';

export type LandingLocationKey =
  | 'home'
  | 'gurgaon'
  | 'south-delhi'
  | 'ghaziabad'
  | 'noida';

export interface LandingLocationConfig {
  key: LandingLocationKey | (string & {});
  slug: string;
  canonicalPath: string;
  cityLabel: string;
  waLocation: string;
  heroAltLocation: string;
  defaultFormCity?: string;
  schemaCity?: string;
}

const UPPERCASE_WORDS = new Set(['dlf', 'mg', 'ncr', 'icu', 'up']);

export function formatLocationName(slug: string): string {
  return decodeURIComponent(slug)
    .trim()
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => {
      const lower = word.toLowerCase();
      if (UPPERCASE_WORDS.has(lower)) return lower.toUpperCase();
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

export function buildDynamicLandingLocation(
  slug: string,
  displayName?: string
): LandingLocationConfig {
  const cleanSlug = slug.toLowerCase().trim();
  const cityLabel = (displayName || formatLocationName(cleanSlug)).trim();
  return {
    key: cleanSlug,
    slug: cleanSlug,
    canonicalPath: `/location/${cleanSlug}`,
    cityLabel,
    waLocation: cityLabel,
    heroAltLocation: cityLabel,
    defaultFormCity: cityLabel,
    schemaCity: cityLabel,
  };
}

export const LANDING_LOCATIONS: Record<LandingLocationKey, LandingLocationConfig> = {
  home: {
    key: 'home',
    slug: '',
    canonicalPath: '/',
    cityLabel: 'Noida & Greater Noida',
    waLocation: 'Noida / Greater Noida',
    heroAltLocation: 'Greater Noida',
  },
  gurgaon: {
    key: 'gurgaon',
    slug: 'gurgaon',
    canonicalPath: '/gurgaon',
    cityLabel: 'Gurgaon',
    waLocation: 'Gurgaon',
    heroAltLocation: 'Gurgaon',
    defaultFormCity: 'Gurgaon',
    schemaCity: 'Gurgaon',
  },
  'south-delhi': {
    key: 'south-delhi',
    slug: 'south-delhi',
    canonicalPath: '/south-delhi',
    cityLabel: 'South Delhi',
    waLocation: 'South Delhi',
    heroAltLocation: 'South Delhi',
    defaultFormCity: 'South Delhi',
    schemaCity: 'South Delhi',
  },
  ghaziabad: {
    key: 'ghaziabad',
    slug: 'ghaziabad',
    canonicalPath: '/ghaziabad',
    cityLabel: 'Ghaziabad',
    waLocation: 'Ghaziabad',
    heroAltLocation: 'Ghaziabad',
    defaultFormCity: 'Ghaziabad',
    schemaCity: 'Ghaziabad',
  },
  noida: {
    key: 'noida',
    slug: 'noida',
    canonicalPath: '/noida',
    cityLabel: 'Noida',
    waLocation: 'Noida',
    heroAltLocation: 'Noida',
    defaultFormCity: 'Noida',
    schemaCity: 'Noida',
  },
};

export const CITY_LANDING_PATHS = [
  '/gurgaon',
  '/south-delhi',
  '/ghaziabad',
  '/noida',
] as const;

export function getLandingLocationByPath(pathname?: string | null): LandingLocationConfig | null {
  if (!pathname) return null;
  const cleanPath = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const match = Object.values(LANDING_LOCATIONS).find((loc) => loc.canonicalPath === cleanPath);
  return match || null;
}

export function getLocationContextFromPath(pathname?: string | null): {
  isLanding: boolean;
  anchorPrefix: string;
  waLocation?: string;
} {
  if (!pathname) {
    return { isLanding: false, anchorPrefix: '/' };
  }
  const cleanPath = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const staticMatch = getLandingLocationByPath(cleanPath);
  if (staticMatch) {
    return {
      isLanding: staticMatch.key !== 'home',
      anchorPrefix: staticMatch.key === 'home' ? '/' : cleanPath,
      waLocation: staticMatch.key === 'home' ? undefined : staticMatch.waLocation,
    };
  }
  if (cleanPath.startsWith('/location/')) {
    const slug = cleanPath.slice('/location/'.length).split('/')[0];
    if (slug) {
      return {
        isLanding: true,
        anchorPrefix: cleanPath,
        waLocation: formatLocationName(slug),
      };
    }
  }
  return { isLanding: false, anchorPrefix: '/' };
}

export function getLandingMetadata(locationKey: LandingLocationKey): Metadata {
  const loc = LANDING_LOCATIONS[locationKey];
  return {
    title: `Patient Attendant & Home Nurse in ${loc.cityLabel} | Stoic Home Care`,
    description: `Verified male & female patient attendants, elderly caretakers and trained home nurses for 12-hour & 24-hour duty in ${loc.cityLabel}. Police-verified staff, same-day placement. घर पर मरीजों और बुजुर्गों की भरोसेमंद देखभाल।`,
    alternates: { canonical: loc.canonicalPath },
  };
}
