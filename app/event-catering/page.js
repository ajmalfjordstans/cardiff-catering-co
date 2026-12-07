import ServicePage, { serviceMetadata } from '@/components/ServicePage';

export const metadata = serviceMetadata('event-catering');

export default function EventCateringPage() {
  return <ServicePage slug="event-catering" />;
}
