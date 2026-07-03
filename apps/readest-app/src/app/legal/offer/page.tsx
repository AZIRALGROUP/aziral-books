import type { Metadata } from 'next';
import OfferContent from './OfferContent';

export const metadata: Metadata = {
  title: 'Public Offer',
  description: 'Aziral Books — Public Offer.',
};

export default function OfferPage() {
  return <OfferContent />;
}
