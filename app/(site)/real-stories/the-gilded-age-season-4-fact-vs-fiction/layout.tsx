import type { Metadata } from "next";

const PAGE_URL =
  "https://www.thevenetiaproject.com/real-stories/the-gilded-age-season-4-fact-vs-fiction";
const PAGE_TITLE = "The Gilded Age Season 4: Fact vs. Fiction";
const PAGE_DESCRIPTION =
  "Fact vs. fiction in The Gilded Age Season 4: the Statue of Liberty finale, Peggy's speech, Grover Cleveland, Rockefeller, the Vanderbilts and what HBO changed.";
const PAGE_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/f/fa/Grover_Cleveland_Portrait.jpg";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  keywords: [
    "The Gilded Age season 4 fact vs fiction",
    "The Gilded Age season 4 true story",
    "The Gilded Age season 4 real people",
    "The Gilded Age Statue of Liberty speech",
    "did Peggy Scott speak at the Statue of Liberty",
    "are the Russells based on the Vanderbilts",
    "The Gilded Age historical accuracy",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    siteName: "The Venetia Project",
    images: [{ url: PAGE_IMAGE, width: 717, height: 1019, alt: "Grover Cleveland" }],
  },
  twitter: {
    card: "summary",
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
  datePublished: "2026-12-19",
  dateModified: "2026-12-25",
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
    { "@type": "ListItem", position: 2, name: PAGE_TITLE, item: PAGE_URL },
  ],
};

export default function GildedAgeFactVsFictionLayout({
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
