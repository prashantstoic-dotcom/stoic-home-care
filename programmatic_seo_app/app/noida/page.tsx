import HomeLandingTemplate from '@/components/HomeLandingTemplate';
import { getLandingMetadata } from '@/lib/landing-locations';

export const metadata = getLandingMetadata('noida');
export const revalidate = 3600;

export default function NoidaPage() {
  return <HomeLandingTemplate locationKey="noida" />;
}
