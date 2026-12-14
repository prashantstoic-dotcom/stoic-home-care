import HomeLandingTemplate from '@/components/HomeLandingTemplate';
import { getLandingMetadata } from '@/lib/landing-locations';

export const metadata = getLandingMetadata('south-delhi');
export const revalidate = 3600;

export default function SouthDelhiPage() {
  return <HomeLandingTemplate locationKey="south-delhi" />;
}
