import ServicePage, { serviceMetadata } from '@/components/ServicePage';

export const metadata = serviceMetadata('private-chef-hire');

export default function PrivateChefHirePage() {
  return <ServicePage slug="private-chef-hire" />;
}
