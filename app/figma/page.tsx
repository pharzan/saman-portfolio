import type { Metadata } from 'next';
import LegacyRedirect from '@/components/LegacyRedirect';

export const metadata: Metadata = {
  title: 'UI Projects - Saman Tinati',
  robots: { index: false, follow: true },
};

export default function LegacyFigmaPage() {
  return <LegacyRedirect href="/ui/" label="UI Projects" />;
}
