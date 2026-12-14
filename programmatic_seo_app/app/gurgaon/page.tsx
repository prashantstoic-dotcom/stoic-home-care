import HomeLandingTemplate from '@/components/HomeLandingTemplate';
import { getLandingMetadata } from '@/lib/landing-locations';

export const metadata = getLandingMetadata('gurgaon');
export const revalidate = 3600;

export default function GurgaonPage() {
  return <HomeLandingTemplate locationKey="gurgaon" />;
}
