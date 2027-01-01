import type { Metadata } from "next";

const PAGE_URL =
  "https://www.thevenetiaproject.com/real-stories/the-countess-of-monte-cristo-true-story";
const PAGE_TITLE =
  "Is The Countess of Monte Cristo Based on a True Story?";
const PAGE_DESCRIPTION =
  "Was Mercédès real? Explore the history behind Netflix's The Countess of Monte Cristo, the Château d'If, Pierre Picaud, and what the series changed from Dumas.";
const PAGE_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Chateau_d%27If.jpg/1280px-Chateau_d%27If.jpg";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  keywords: [
    "The Countess of Monte Cristo true story",
    "is The Countess of Monte Cristo based on a true story",
    "The Countess of Monte Cristo Netflix",
    "The Countess of Monte Cristo vs the book",
    "The Countess of Monte Cristo ending explained",
    "was Mercédès real",
    "Pierre Picaud",
    "François Picaud",
    "Château d'If prison",
    "Abbé Faria real person",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    siteName: "The Venetia Project",
    images: [
      {
        url: PAGE_IMAGE,
        width: 1280,
        height: 644,
        alt: "The Château d'If island fortress off the coast of Marseille",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [PAGE_IMAGE],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  mainEntityOfPage: PAGE_URL,
  image: PAGE_IMAGE,
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  author: { "@type": "Organization", name: "The Venetia Project" },
  publisher: { "@type": "Organization", name: "The Venetia Project" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.thevenetiaproject.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "The Countess of Monte Cristo: True Story",
      item: PAGE_URL,
    },
  ],
};

export default function CountessOfMonteCristoTrueStoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
