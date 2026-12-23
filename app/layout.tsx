import type { Metadata } from 'next';
import { brandFontVariables } from '@/brand/fonts';
import './globals.css';
import '@/brand/brand.css';
import '@/brand/typography.css';
import { AnnouncementBanner } from '@/components/announcement-banner';
import {
  BASE_PATH,
  CANONICAL_URL,
  DEFAULT_ROBOTS,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_ORIGIN,
  buildThanksJsonLd,
} from '@/lib/seo';

const thanksJsonLd = JSON.stringify(buildThanksJsonLd());

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  applicationName: SITE_NAME,
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  keywords: [...SITE_KEYWORDS],
  robots: DEFAULT_ROBOTS,
  alternates: { canonical: BASE_PATH },
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: CANONICAL_URL,
    siteName: SITE_NAME,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${brandFontVariables}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: thanksJsonLd }}
        />
        <AnnouncementBanner />
        {children}
      </body>
    </html>
  );
}
