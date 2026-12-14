import HomeLandingTemplate from '@/components/HomeLandingTemplate';
import { getLandingMetadata } from '@/lib/landing-locations';

export const metadata = getLandingMetadata('home');
export const revalidate = 3600;

export default function HomePage() {
  return <HomeLandingTemplate locationKey="home" />;
}
