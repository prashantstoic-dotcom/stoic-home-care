import HomeLandingTemplate from '@/components/HomeLandingTemplate';
import { getLandingMetadata } from '@/lib/landing-locations';

export const metadata = getLandingMetadata('ghaziabad');
export const revalidate = 3600;

export default function GhaziabadPage() {
  return <HomeLandingTemplate locationKey="ghaziabad" />;
}
