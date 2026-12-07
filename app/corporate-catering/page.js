import ServicePage, { serviceMetadata } from '@/components/ServicePage';

export const metadata = serviceMetadata('corporate-catering');

export default function CorporateCateringPage() {
  return <ServicePage slug="corporate-catering" />;
}
