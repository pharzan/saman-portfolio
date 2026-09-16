'use client';

import Link from 'next/link';
import { useEffect } from 'react';

interface LegacyRedirectProps {
  href: string;
  label: string;
}

export default function LegacyRedirect({ href, label }: LegacyRedirectProps) {
  useEffect(() => {
    window.location.replace(href);
  }, [href]);

  return (
    <main className="legacy-redirect">
      <p>
        This section has moved to <Link href={href}>{label}</Link>.
      </p>
    </main>
  );
}
