import type { Metadata } from "next";

const PAGE_URL = "https://www.thevenetiaproject.com/real-stories/the-education-of-jane-cumming";
const PAGE_TITLE = "The Education of Jane Cumming True Story: What Happened Next";
const PAGE_DESCRIPTION =
  "The true story behind The Education of Jane Cumming: the 1810 Edinburgh court case, what happened to Jane Cumming, Jane Pirie and Marianne Woods, and the link to The Children's Hour.";
const PAGE_IMAGE =
  "https://www.velato.app/shelves/the-education-of-jane-cumming/scotch-verdict.jpg";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  keywords: [
    "The Education of Jane Cumming true story",
    "what happened to Jane Cumming",
    "Jane Pirie and Marianne Woods",
    "Woods and Pirie v Cumming Gordon",
    "The Children's Hour true story",
    "Scotch Verdict",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    siteName: "The Venetia Project",
    images: [{ url: PAGE_IMAGE, width: 300, height: 450, alt: "Cover of Scotch Verdict by Lillian Faderman" }],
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
  dateModified: "2027-01-01",
  author: { "@type": "Organization", name: "The Venetia Project" },
  publisher: { "@type": "Organization", name: "The Venetia Project" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.thevenetiaproject.com/" },
    { "@type": "ListItem", position: 2, name: "The Education of Jane Cumming True Story", item: PAGE_URL },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is The Education of Jane Cumming based on a true story?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The film is based on the real 1810 collapse of Jane Pirie and Marianne Woods's Edinburgh school after their pupil Jane Cumming accused them of a sexual relationship. The teachers sued Jane's grandmother, Dame Helen Cumming Gordon, for defamation.",
      },
    },
    {
      "@type": "Question",
      name: "Did Jane Pirie and Marianne Woods win their court case?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ultimately, yes. They lost by four judges to three in 1811, won by the same margin on review in 1812, and prevailed after Dame Helen Cumming Gordon's appeal was refused. Legal costs consumed most of their damages.",
      },
    },
    {
      "@type": "Question",
      name: "Why was Jane Cumming allowed to testify?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Close family members were normally excluded as witnesses, but the judges treated Jane's illegitimate birth as placing her outside that formal family relationship. Her evidence was admitted with an explicit warning about its credibility.",
      },
    },
    {
      "@type": "Question",
      name: "Were Jane Pirie and Marianne Woods really lovers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The surviving record cannot establish that. The court's final result did not prove what happened privately, and historians continue to disagree about how the women's intimate friendship should be understood.",
      },
    },
    {
      "@type": "Question",
      name: "How did the case inspire The Children's Hour?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "William Roughead retold the Drumsheugh case in Bad Companions in 1930. That account inspired Lillian Hellman's 1934 play The Children's Hour, which was later adapted for film, most famously in 1961.",
      },
    },
  ],
};

export default function JaneCummingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {children}
    </>
  );
}
