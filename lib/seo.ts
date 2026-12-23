import type { Metadata } from 'next';

export const SITE_ORIGIN = 'https://turboism.dev';
export const BASE_PATH = '/thanks';
export const CANONICAL_URL = `${SITE_ORIGIN}${BASE_PATH}`;
export const SITEMAP_URL = `${CANONICAL_URL}/sitemap.xml`;
export const SITE_NAME = 'Turboism Thanks';
export const SITE_DESCRIPTION =
  'A public record of gratitude to the people who have shaped Turboism.';

export const SITE_KEYWORDS = [
  'Turboism',
  'Turboism Thanks',
  'contributors',
  'acknowledgements',
  'Live2D community',
] as const;

export const DEFAULT_ROBOTS: Metadata['robots'] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
};

/** Builds AboutPage JSON-LD for the public acknowledgements page. */
export function buildThanksJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: CANONICAL_URL,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Turboism',
      url: SITE_ORIGIN,
    },
    inLanguage: ['en', 'zh-CN', 'ja'],
  };
}
