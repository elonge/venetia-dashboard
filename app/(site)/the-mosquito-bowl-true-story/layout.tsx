import { Metadata } from "next";

const PAGE_URL = "https://www.thevenetiaproject.com/the-mosquito-bowl-true-story";
const PAGE_TITLE = "The Mosquito Bowl True Story: Who Dies, Who Survives & Fact vs. Fiction";
const PAGE_DESCRIPTION =
  "Who dies in Netflix's The Mosquito Bowl? Fact-check the true story: Tony Butkovich, Bob Bauman, Dave Schreiner, George Murphy, John McLaughry's survival, the buried dog tags, and 1944 game.";
const IMAGE_URL =
  "https://www.thevenetiaproject.com/mosquito-bowl/mosquito-bowl-guadalcanal-illustration.png";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "The Mosquito Bowl true story",
    "who dies in The Mosquito Bowl",
    "The Mosquito Bowl who survived",
    "The Mosquito Bowl fact vs fiction",
    "Mosquito Bowl movie accuracy",
    "Mosquito Bowl dog tags buried",
    "George Murphy Okinawa",
    "Mosquito Bowl Guadalcanal 1944",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: IMAGE_URL,
        width: 1096,
        height: 1434,
        alt: "Illustration of Marines playing the Mosquito Bowl on Guadalcanal in 1944",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [IMAGE_URL],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "The Mosquito Bowl True Story: Who Dies, Who Survives & Complete Fact vs. Fiction Guide",
  description: PAGE_DESCRIPTION,
  mainEntityOfPage: PAGE_URL,
  image: IMAGE_URL,
  datePublished: "2026-12-12",
  dateModified: "2026-12-15",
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
      name: "The Venetia Project",
      item: "https://www.thevenetiaproject.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "The Mosquito Bowl True Story",
      item: PAGE_URL,
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is Netflix's The Mosquito Bowl based on a true story?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The Christmas Eve 1944 football game on Guadalcanal, the four central Marines, and their service at Okinawa are real. The film compresses their timelines, places them together at battles they did not all fight, and invents private scenes and a shared college rivalry.",
      },
    },
    {
      "@type": "Question",
      name: "Who dies in The Mosquito Bowl, and who survives?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No, they do not all die, but three of the four main Marines—and 15 of the 65 players overall—were killed at Okinawa in 1945. Tony Butkovich died on April 18, 1945; supporting player George Murphy was killed at Sugar Loaf Hill in May 1945; Bob Bauman was killed on June 6, 1945; and Dave Schreiner died of wounds on June 21, 1945. John McLaughry was the only one of the four leads to survive the war, living until 2007 (age 90).",
      },
    },
    {
      "@type": "Question",
      name: "Did the Mosquito Bowl football game really happen?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The 4th and 29th Marine Regiments played on Guadalcanal on December 24, 1944, while the 6th Marine Division prepared for Okinawa.",
      },
    },
    {
      "@type": "Question",
      name: "What was the score of the real Mosquito Bowl?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The real Mosquito Bowl ended in a 0-0 tie. A late interception by the 4th Marines stopped the 29th Marines' final drive.",
      },
    },
    {
      "@type": "Question",
      name: "Were John McLaughry, Tony Butkovich, Bob Bauman, and Dave Schreiner real people?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. All four were accomplished football players who became Marines. McLaughry, Bauman, and Schreiner played for the 4th Marines; Butkovich played for the opposing 29th Marines. Wisconsin sources often render Bauman as Baumann, but his family and the film use Bauman.",
      },
    },
    {
      "@type": "Question",
      name: "Was George Murphy a real Marine in The Mosquito Bowl?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. George Murphy was a former Notre Dame football captain, a Mosquito Bowl player, and a platoon leader in the 29th Marines. He was killed during the battle for Sugar Loaf Hill on Okinawa, although historical accounts differ about the exact circumstances of his final action.",
      },
    },
    {
      "@type": "Question",
      name: "Did the four men fight together at Tarawa?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The film uses Tarawa as a compressed shared combat experience, but the four central men were not together in the November 1943 battle.",
      },
    },
    {
      "@type": "Question",
      name: "Did Tony Butkovich play against Dave Schreiner and Bob Bauman in college?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Schreiner's last Wisconsin season was 1942, while Butkovich's celebrated Purdue season was 1943. Their on-screen college rivalry is a narrative invention.",
      },
    },
    {
      "@type": "Question",
      name: "Did three of the four Mosquito Bowl stars die at Okinawa?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Butkovich was killed on April 18, 1945, Bauman on June 6, and Schreiner died of wounds on June 21. They did not die together in one climactic action.",
      },
    },
    {
      "@type": "Question",
      name: "Did John McLaughry survive the war?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. McLaughry survived Okinawa, returned home, raised a family, painted, and coached college football. He died in 2007 at age 90.",
      },
    },
    {
      "@type": "Question",
      name: "Did John McLaughry really bury his friends' dog tags?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No documented historical record confirms that John McLaughry ceremonially buried his friends' dog tags after Okinawa. While he survived and carried the memory of his fallen teammates home, the scene should be treated as unverified or symbolic rather than established fact.",
      },
    },
    {
      "@type": "Question",
      name: "Did 15 Mosquito Bowl players die at Okinawa?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most historical accounts, including Buzz Bissinger's book and TIME, record that 15 of the 65 Marines who played were killed at Okinawa; Netflix Tudum gives 14 of 64. The difference appears to reflect how the surviving roster is counted.",
      },
    },
    {
      "@type": "Question",
      name: "Why was it called the Mosquito Bowl?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The game was billed at the time as the Football Classic and later became known as the Mosquito Bowl, a name associated with the South Pacific Armed Forces Radio service called the Mosquito Network.",
      },
    },
  ],
};

export default function MosquitoBowlLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {[articleSchema, breadcrumbSchema, faqSchema].map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      {children}
    </>
  );
}
