import { JsonLd } from '@/components/JsonLd';
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL, paths } from '@/lib/seo';
import HomeContent from './HomeContent';

const timelineParts = [
  { name: 'Intelligenza artificiale', url: `${SITE_URL}${paths.timeline}` },
  { name: 'Cybersicurezza', url: `${SITE_URL}/t/cybersecurity` },
  { name: 'Data center Italia', url: `${SITE_URL}/t/datacenter` },
  { name: 'Lavoro e automazione', url: `${SITE_URL}/t/work-automation` },
  { name: 'Guerre e tecnologia', url: `${SITE_URL}/t/war-tech` },
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: SITE_TITLE,
          description: SITE_DESCRIPTION,
          url: SITE_URL,
          isPartOf: { '@id': `${SITE_URL}/#website` },
          inLanguage: ['it', 'en'],
          hasPart: timelineParts.map((part) => ({
            '@type': 'WebPage',
            name: part.name,
            url: part.url,
          })),
        }}
      />
      <HomeContent />
    </>
  );
}
