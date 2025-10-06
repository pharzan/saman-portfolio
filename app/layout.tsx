import type { Metadata } from 'next';
import { siteMetadata } from '@/data/portfolio';
import './globals.css';

export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  keywords: siteMetadata.keywords,
  authors: [{ name: siteMetadata.author }],
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://cloud.umami.is/script.js" data-website-id="31fae96a-4f5b-45d1-89ca-3a31488e0a38"></script>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
