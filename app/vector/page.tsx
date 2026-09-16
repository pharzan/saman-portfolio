import type { Metadata } from 'next';
import LegacyRedirect from '@/components/LegacyRedirect';

export const metadata: Metadata = {
  title: 'Graphic Design Projects - Saman Tinati',
  robots: { index: false, follow: true },
};

export default function LegacyVectorPage() {
  return <LegacyRedirect href="/graphic-design/" label="Graphic Design Projects" />;
}
