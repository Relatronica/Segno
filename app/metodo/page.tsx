import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { pages, paths, SITE_NAME, SITE_URL } from '@/lib/seo';
import MetodoContent from './MetodoContent';

export const metadata: Metadata = {
  title: pages.metodo.title,
  description: pages.metodo.description,
  alternates: { canonical: `${SITE_URL}${paths.metodo}` },
  openGraph: {
    title: `${pages.metodo.title} | ${SITE_NAME}`,
    description: pages.metodo.description,
    url: `${SITE_URL}${paths.metodo}`,
  },
};

export default function MetodoPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `${pages.metodo.title} | ${SITE_NAME}`,
          description: pages.metodo.description,
          url: `${SITE_URL}${paths.metodo}`,
          isPartOf: { '@id': `${SITE_URL}/#website` },
          inLanguage: ['it', 'en'],
        }}
      />
      <MetodoContent />
    </>
  );
}
