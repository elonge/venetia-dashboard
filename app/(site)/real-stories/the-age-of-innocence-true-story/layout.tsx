import type { Metadata } from "next";

const PAGE_URL =
  "https://www.thevenetiaproject.com/real-stories/the-age-of-innocence-true-story";
const PAGE_TITLE =
  "Is Netflix's The Age of Innocence Based on a True Story?";
const PAGE_DESCRIPTION =
  "Was Ellen Olenska a real person? Discover the divorce scandals, powerful families and Edith Wharton's own love affair behind Netflix's The Age of Innocence.";
const PAGE_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/b/bc/Edith_Newbold_Jones_Wharton_%28cropped%29.jpg";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  keywords: [
    "The Age of Innocence Netflix true story",
    "is The Age of Innocence based on a true story",
    "The Age of Innocence real people",
    "was Ellen Olenska a real person",
    "what year is The Age of Innocence set in",
    "Edith Wharton The Age of Innocence history",
    "The Age of Innocence and The Gilded Age",
    "1870s New York high society",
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
        width: 920,
        height: 1210,
        alt: "Portrait of novelist Edith Wharton",
      },
    ],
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
      name: "The Age of Innocence: Real History",
      item: PAGE_URL,
    },
  ],
};

export default function AgeOfInnocenceTrueStoryLayout({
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
