import { Metadata } from 'next';
import VenetiaBio from './VenetiaBio';

const PAGE_URL = 'https://www.thevenetiaproject.com/venetia';
const PAGE_TITLE = 'Venetia Stanley (1887–1948): Biography & Asquith Letters';
const PAGE_DESCRIPTION =
  "Who was Venetia Stanley (1887–1948)? Biography of H.H. Asquith's wartime confidante, her 1915 marriage to Edwin Montagu, Robert Harris's Precipice, letters, and rare 1928 footage.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,

  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/venetia-without-clementine.png'],
  },

  // Helps Google surface this page for "venetia stanley" Knowledge Panel queries
  alternates: {
    canonical: PAGE_URL,
  },
};

export default function VenetiaPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    mainEntity: {
      '@type': 'Person',
      '@id': `${PAGE_URL}#venetia-stanley`,
      name: 'Venetia Stanley',
      alternateName: ['Venetia Montagu', 'Beatrice Venetia Stanley', 'Beatrice Venetia Stanley Montagu'],
      birthDate: '1887-08-22',
      deathDate: '1948-08-03',
      birthPlace: {
        '@type': 'Place',
        name: 'Alderley Edge, Cheshire, England',
      },
      deathPlace: {
        '@type': 'Place',
        name: 'London, England',
      },
      description:
        'British aristocrat, socialite, and the principal correspondent of Prime Minister H.H. Asquith during World War I. She converted to Judaism and married Liberal politician Edwin Montagu in 1915.',
      image: 'https://www.thevenetiaproject.com/venetia-without-clementine.png',
      spouse: {
        '@type': 'Person',
        name: 'Edwin Montagu',
        url: 'https://www.thevenetiaproject.com/edwin-montagu-precipice',
      },
      children: [
        {
          '@type': 'Person',
          name: 'Judith Montagu',
        },
      ],
      // Ties Venetia to her Wikipedia / Wikidata identity — helps Google's Knowledge Graph
      sameAs: [
        'https://en.wikipedia.org/wiki/Venetia_Stanley',
      ],
      knowsAbout: [
        'H.H. Asquith',
        'World War I British politics',
        'Edwardian society',
        'Edwin Montagu',
      ],
    },
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    mainEntityOfPage: PAGE_URL,
    about: { '@id': `${PAGE_URL}#venetia-stanley` },
    image: 'https://www.thevenetiaproject.com/venetia-without-clementine.png',
    author: { '@type': 'Organization', name: 'The Venetia Project' },
    publisher: { '@type': 'Organization', name: 'The Venetia Project' },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Were Asquith and Venetia Stanley lovers?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Historians generally conclude their relationship was an intense emotional and intellectual attachment rather than a proven sexual affair. Over 500 surviving letters show extraordinary intimacy and wartime political candor from Prime Minister H.H. Asquith, but do not prove a physical affair.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why did Venetia Stanley marry Edwin Montagu?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "She accepted Edwin Montagu in 1915 after years of hesitation, choosing companionship, financial security, and independence as Prime Minister Asquith's obsessive demands grew overwhelming. She converted to Judaism to meet the Montagu family inheritance settlement and married Edwin in July 1915.",
        },
      },
      {
        '@type': 'Question',
        name: 'Did Venetia Stanley convert to Judaism?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Venetia converted to Judaism in 1915 in order to marry Edwin Montagu and preserve his family inheritance under his father Lord Swaythling’s will. Privately, she described the conversion in practical terms rather than religious conviction.',
        },
      },
      {
        '@type': 'Question',
        name: 'Did Venetia Stanley have children?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Venetia had one daughter, Judith Montagu, born on 6 February 1923. Society rumors later questioned whether Edwin Montagu was Judith’s biological father, often pointing to William Humble Eric Ward (later 3rd Earl of Dudley), though no definitive proof survives.',
        },
      },
      {
        '@type': 'Question',
        name: 'Who was Venetia Stanley to Winston and Clementine Churchill?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Venetia Stanley was Clementine Churchill's cousin through the Stanley family and a close companion in the Edwardian Churchill and Asquith circles. She served as a bridesmaid at Winston and Clementine Churchill's wedding on 12 September 1908 at St Margaret's, Westminster.",
        },
      },
      {
        '@type': 'Question',
        name: "Is Robert Harris's Precipice based on a true story?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Yes, closely. Robert Harris built Precipice around real historical figures—H.H. Asquith, Venetia Stanley, and Edwin Montagu—and quotes directly from Asquith's surviving wartime letters, while dramatizing connective scenes and inventing intelligence officer Paul Deemer.",
        },
      },
      {
        '@type': 'Question',
        name: 'What happened to Venetia Stanley after 1915?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'After marrying Edwin Montagu in July 1915, Venetia lived at the center of London political society, gave birth to her daughter Judith in 1923, and was widowed when Edwin died in 1924. She remained a prominent society hostess until her death in London on 3 August 1948.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is there any footage of Venetia Stanley?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. A rare surviving 1928 archival film clip captures Venetia Stanley (then Venetia Montagu) playing bridge with her mother, Dowager Lady Stanley of Alderley, at Alderley Edge.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <VenetiaBio />
    </>
  );
}
