import Link from "next/link";
import { Metadata } from "next";
import { ReactNode } from "react";
import { ArrowRight, BookOpen, CalendarDays, FileText, Quote } from "lucide-react";

const PAGE_URL = "https://www.thevenetiaproject.com/asquith-letters-venetia-stanley";
const PAGE_TITLE =
  "H.H. Asquith's Letters to Venetia Stanley (1910–1915): The Affair, State Secrets & Archive";
const PAGE_DESCRIPTION =
  "Were Asquith and Venetia Stanley lovers? Explore the real 1910–1915 letters between Prime Minister H.H. Asquith and Venetia Stanley—state secrets, Cabinet meetings, the May 1915 breakup, and the surviving archive.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "H.H. Asquith's Letters to Venetia Stanley (1910–1915)",
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    images: ["/asquith_venetia_split_screen.jpg"],
  },
};

const keyTimeline = [
  {
    date: "1910–1911",
    title: "First letters within Violet Asquith's circle.",
    body: "Venetia Stanley—close friend of Asquith's daughter Violet and cousin to Clementine Churchill—begins receiving friendly notes from the Prime Minister.",
    href: "/chapter/asquith-letters-venetia-stanley",
    linkLabel: "Read the introduction chapter",
  },
  {
    date: "January 1912",
    title: "The Sicily holiday shifts the bond.",
    body: "During a winter holiday in Sicily with Asquith and Edwin Montagu, the correspondence deepens into an intimate intellectual confessional.",
    href: "/chapter/asquith-venetia-sicily-1912",
    linkLabel: "Explore the Sicily journey",
  },
  {
    date: "24 July 1914",
    title: "The July Crisis enters the letters.",
    body: "As Europe slides toward war, Asquith sends Venetia private Cabinet updates and diplomatic assessments—sometimes writing three times in a single day.",
    href: "/daily/1914-07-24",
    linkLabel: "Read the 24 July 1914 entry",
  },
  {
    date: "4 August 1914",
    title: "Britain declares war—and state secrets flow freely.",
    body: "Throughout August 1914 and the winter of 1914–1915, Asquith writes from the Cabinet table, encloses confidential telegrams, and asks Venetia for counsel.",
    href: "/daily/1914-08-04",
    linkLabel: "Read the 4 August 1914 entry",
  },
  {
    date: "26 January 1915",
    title: "Peak wartime dependence.",
    body: "Asquith describes Venetia as his 'pole-star' and 'life-buoy' while sharing Dardanelles strategy and Cabinet rivalries as she begins nursing training.",
    href: "/daily/1915-01-26",
    linkLabel: "Read the 26 January 1915 letters",
  },
  {
    date: "12 May 1915",
    title: "The 'death-blow': Venetia announces her engagement.",
    body: "Venetia tells Asquith she is marrying Edwin Montagu. Asquith replies 'this breaks my heart'—days before Admiral Fisher resigns and the Shells Scandal collapses his Liberal government.",
    href: "/daily/1915-05-12",
    linkLabel: "Read the 12 May 1915 entry",
  },
] as const;

const faqItems = [
  {
    question: "Were H.H. Asquith and Venetia Stanley lovers?",
    answer:
      "Most historians conclude that H.H. Asquith and Venetia Stanley had an intense emotional and intellectual romance rather than a proven physical affair. Over 500 surviving letters show extraordinary intimacy, jealousy, and dependence from the 62-year-old Prime Minister toward the 27-year-old aristocrat, but they do not prove a sexual relationship.",
  },
  {
    question: "How many letters did H.H. Asquith write to Venetia Stanley?",
    answer:
      "More than 500 letters from Asquith to Venetia Stanley survive in the historical record (spanning 1910 to 1915, with scattered later notes), and 431 letters across 331 dated entries are indexed and searchable in The Venetia Project archive. During the peak of the First World War crisis in 1914–1915, Asquith frequently wrote two or three times a day.",
  },
  {
    question: "What state secrets did Asquith share with Venetia Stanley?",
    answer:
      "Asquith repeatedly shared confidential Cabinet discussions, military strategy regarding the Western Front and the Dardanelles, diplomatic cables, and carbon copies of official telegrams—sent through ordinary post. At least 15 surviving letters were written while he was actively on duty in Cabinet meetings, committees, or on the Treasury Bench in the House of Commons.",
  },
  {
    question: "Did Venetia Stanley's letters to Asquith survive?",
    answer:
      "Almost none survived. After Venetia abruptly ended the intimacy in May 1915 to marry Edwin Montagu, Asquith destroyed nearly all of her letters. Historians reconstruct her views indirectly through Asquith's replies and through her surviving correspondence with Edwin Montagu in the Trinity College Cambridge archive.",
  },
  {
    question: "How did the relationship between Asquith and Venetia Stanley end?",
    answer:
      "It ended abruptly on 12 May 1915, when Venetia wrote to tell Asquith that she had agreed to marry his Cabinet protégé Edwin Montagu and convert to Judaism. Asquith called the news a 'death-blow' and told her 'this breaks my heart'; he did not attend their wedding on 26 July 1915.",
  },
  {
    question: "Did the affair force Asquith to resign as Prime Minister?",
    answer:
      "Not directly, though the May 1915 breakup struck at the exact moment his Liberal government fell. Within a week of Venetia's engagement announcement, Admiral Fisher resigned over the Dardanelles and the Shells Scandal forced Asquith into a Coalition government on 19 May 1915. He remained Prime Minister until December 1916, when wartime setbacks and David Lloyd George's political maneuverings finally forced his resignation.",
  },
  {
    question: "Where are the original Asquith letters to Venetia Stanley kept today?",
    answer:
      "The principal collection of Asquith's letters to Venetia Stanley is held at the Bodleian Library at the University of Oxford. They were first published in full scholarly form in 1982 by Michael and Eleanor Brock (H.H. Asquith: Letters to Venetia Stanley, Oxford University Press) and later inspired Robert Harris's 2024 novel Precipice.",
  },
] as const;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  image: [
    "https://www.thevenetiaproject.com/asquith_venetia_split_screen.jpg",
    "https://www.thevenetiaproject.com/letter_quote_January_13_1915.png",
  ],
  mainEntityOfPage: PAGE_URL,
  author: {
    "@type": "Organization",
    name: "The Venetia Project",
  },
  publisher: {
    "@type": "Organization",
    name: "The Venetia Project",
  },
  about: [
    {
      "@type": "Person",
      name: "H.H. Asquith",
      sameAs: "https://en.wikipedia.org/wiki/H._H._Asquith",
    },
    {
      "@type": "Person",
      name: "Venetia Stanley",
      url: "https://www.thevenetiaproject.com/venetia",
      sameAs: "https://en.wikipedia.org/wiki/Venetia_Stanley",
    },
    {
      "@type": "Person",
      name: "Edwin Montagu",
      url: "https://www.thevenetiaproject.com/edwin-montagu-precipice",
      sameAs: "https://en.wikipedia.org/wiki/Edwin_Montagu",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

function QuoteCard({
  date,
  author,
  children,
}: {
  date: string;
  author: string;
  children: ReactNode;
}) {
  return (
    <figure className="rounded-sm border border-border-beige/60 bg-white/80 p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-muted-gray">
        <Quote size={14} />
        <span>{date}</span>
      </div>
      <blockquote className="font-serif text-base italic leading-relaxed text-navy/90">
        {children}
      </blockquote>
      <figcaption className="mt-3 text-sm text-stone-500">{author}</figcaption>
    </figure>
  );
}

function RelatedLink({
  href,
  label,
  description,
}: {
  href: string;
  label: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-sm border border-border-beige/60 bg-white/70 p-5 transition-colors hover:border-accent-green/40 hover:bg-white"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-lg font-serif font-semibold text-navy">{label}</p>
        <ArrowRight
          size={16}
          className="shrink-0 text-accent-brown transition-transform group-hover:translate-x-1"
        />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-navy/75">{description}</p>
    </Link>
  );
}

export default function AsquithLettersVenetiaStanleyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="bg-page-bg">
        <div className="mx-auto flex max-w-7xl gap-12 px-6 py-12">
          {/* Sidebar TOC */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-12 space-y-8">
              <div className="border-b border-border-beige/60 pb-4">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-muted-gray">
                  <BookOpen size={14} />
                  <span>On This Page</span>
                </div>
              </div>

              <nav className="flex flex-col gap-4 text-sm font-medium text-stone-600">
                <a href="#overview" className="transition-colors hover:text-accent-green">
                  How the Letters Began
                </a>
                <a href="#lovers" className="transition-colors hover:text-accent-green">
                  Were They Lovers?
                </a>
                <a href="#state-secrets" className="transition-colors hover:text-accent-green">
                  Wartime State Secrets
                </a>
                <a href="#venetias-replies" className="transition-colors hover:text-accent-green">
                  Venetia&apos;s Lost Replies
                </a>
                <a href="#may-1915" className="transition-colors hover:text-accent-green">
                  May 1915 &amp; Asquith&apos;s Fall
                </a>
                <a href="#archive" className="transition-colors hover:text-accent-green">
                  Where the Letters Are Kept
                </a>
                <a href="#faq" className="transition-colors hover:text-accent-green">
                  Frequently Asked Questions
                </a>
              </nav>

              <div className="border-t border-border-beige/60 pt-6">
                <Link
                  href="/archive_search"
                  className="group flex items-center gap-2 text-xs font-bold text-navy transition-colors hover:text-accent-green"
                >
                  <FileText size={14} />
                  <span>Search the 431 letters</span>
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Article */}
          <article className="min-w-0 max-w-4xl flex-1">
            <header className="mb-12">
              <div className="flex flex-col gap-8 md:flex-row md:items-start">
                <div className="flex-1">
                  <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-accent-brown">
                    <CalendarDays size={14} />
                    <span>Primary-Source Pillar Guide</span>
                  </div>
                  <h1 className="text-4xl font-serif font-bold leading-tight text-navy md:text-5xl">
                    H.H. Asquith&apos;s Letters to Venetia Stanley: The Affair, State Secrets &amp; Surviving Archive
                  </h1>
                  <p className="mt-5 text-xl font-serif italic leading-relaxed text-navy/85">
                    Between 1910 and May 1915, British Prime Minister H.H. Asquith wrote more than
                    500 surviving letters to 26-year-old Venetia Stanley—turning a wartime premiership
                    into one of the most astonishing epistolary obsessions in modern British history.
                  </p>
                  <div className="mt-6 rounded-sm border-l-4 border-accent-brown bg-stone-50/90 p-5 font-serif text-base leading-relaxed text-navy/90 shadow-sm">
                    <p>
                      <strong>The Short Story:</strong> The letters between Prime Minister H.H. Asquith
                      and{' '}
                      <Link
                        href="/venetia"
                        className="font-semibold text-accent-brown underline underline-offset-4 hover:text-navy"
                      >
                        Venetia Stanley
                      </Link>{' '}
                      are completely real. Written up to three times a day—sometimes from the Cabinet
                      table during World War I—they reveal an intense emotional romance and serious
                      breaches of state secrecy, ending abruptly on 12 May 1915 when Venetia agreed to
                      marry Edwin Montagu.
                    </p>
                  </div>
                </div>

                <figure className="w-full md:w-56 md:shrink-0">
                  <img
                    src="/asquith_venetia_split_screen.jpg"
                    alt="Prime Minister H.H. Asquith and Venetia Stanley"
                    className="block w-full rounded-sm border-4 border-[#FDFBF7] shadow-md sepia-[0.15]"
                  />
                  <figcaption className="mt-2 text-xs italic text-stone-500">
                    Prime Minister H.H. Asquith and Venetia Stanley during the 1912–1915 correspondence.
                  </figcaption>
                </figure>
              </div>

              {/* Key Metrics Strip */}
              <dl className="mt-8 grid grid-cols-2 gap-4 rounded-sm border border-border-beige bg-section-bg/80 p-5 text-sm sm:grid-cols-4">
                <div>
                  <dt className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-gray">
                    Surviving Corpus
                  </dt>
                  <dd className="mt-1 font-serif text-lg font-bold text-navy">500+ Letters</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-gray">
                    Indexed Here
                  </dt>
                  <dd className="mt-1 font-serif text-lg font-bold text-navy">431 Letters (331 Days)</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-gray">
                    Peak Frequency
                  </dt>
                  <dd className="mt-1 font-serif text-lg font-bold text-navy">Up to 3× / Day</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-gray">
                    Archive Home
                  </dt>
                  <dd className="mt-1 font-serif text-lg font-bold text-navy">Bodleian Library</dd>
                </div>
              </dl>
            </header>

            <div className="space-y-14 text-base leading-relaxed text-navy/85">
              {/* Section 1 */}
              <section id="overview" className="scroll-mt-20 space-y-5">
                <h2 className="text-3xl font-serif font-bold text-navy">
                  1. How the Correspondence Began — and Escalated (1910–1915)
                </h2>
                <p>
                  Herbert Henry Asquith (1852–1928) first knew Venetia Stanley (1887–1948) as the
                  closest friend of his daughter Violet Asquith. Venetia was the youngest daughter of
                  Lord Sheffield (4th Baron Stanley of Alderley), thirty-five years Asquith&apos;s junior,
                  and a fixture in the aristocratic Liberal circle that also included her cousin
                  Clementine Churchill.
                </p>
                <p>
                  What started as lighthearted correspondence in 1910–1911 transformed after a January
                  1912 holiday in Sicily and a Mediterranean cruise aboard HMS <em>Enchantress</em>.
                  By 1913–1914, Asquith was taking Venetia on weekly{' '}
                  <Link
                    href="/chapter/asquith-venetia-friday-drives"
                    className="font-semibold text-accent-brown underline decoration-accent-brown/40 underline-offset-4 hover:text-navy"
                  >
                    Friday afternoon motor drives
                  </Link>{' '}
                  out of London and writing to her constantly whenever they were apart. When the
                  July Crisis erupted in 1914 and Britain entered the First World War, the letters
                  became his daily emotional anchor: he called her his <em>&quot;pole-star&quot;</em> and{' '}
                  <em>&quot;life-buoy,&quot;</em> pouring out anxieties he concealed from his Cabinet and his
                  wife Margot.
                </p>

                <div className="grid gap-4 md:grid-cols-2">
                  <QuoteCard date="1915-02-27" author="H.H. Asquith to Venetia Stanley">
                    &quot;You are the only woman I have known who can think in the real sense... it was
                    born in, &amp; with, you.&quot;
                  </QuoteCard>
                  <QuoteCard date="1915-01-25" author="H.H. Asquith to Venetia Stanley">
                    &quot;You have been the pole-star of my life.&quot;
                  </QuoteCard>
                </div>

                {/* Chronological Timeline */}
                <div className="mt-6 rounded-sm border border-border-beige/70 bg-section-bg/60 p-6">
                  <p className="mb-4 text-[10px] font-black uppercase tracking-[0.24em] text-accent-brown">
                    Chronology of the Letters
                  </p>
                  <ol className="space-y-5">
                    {keyTimeline.map((item) => (
                      <li
                        key={item.date}
                        className="border-l-2 border-accent-brown/40 pl-4"
                      >
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-gray">
                          {item.date}
                        </p>
                        <h3 className="mt-1 font-serif text-lg font-bold text-navy">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate">{item.body}</p>
                        <Link
                          href={item.href}
                          className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-accent-brown hover:text-navy"
                        >
                          <span>{item.linkLabel}</span>
                          <ArrowRight size={13} />
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>

              {/* Section 2 */}
              <section id="lovers" className="scroll-mt-20 space-y-5 border-t border-border-beige pt-12">
                <h2 className="text-3xl font-serif font-bold text-navy">
                  2. Were H.H. Asquith and Venetia Stanley Lovers?
                </h2>
                <div className="rounded-sm border-l-4 border-accent-green/40 bg-white/70 p-5">
                  <p className="font-bold text-navy mb-1">
                    The Historical Consensus: Intense emotional romance, not a proven sexual affair.
                  </p>
                  <p className="text-sm leading-relaxed text-slate">
                    Asquith was unquestionably in love with Venetia Stanley and obsessed with her
                    company, but the surviving letters contain no proof of a physical sexual
                    relationship. Most historians—including editors Michael and Eleanor Brock—treat the
                    bond as an unconsummated, fiercely intimate emotional infatuation.
                  </p>
                </div>
                <p>
                  That distinction matters because it captures why the relationship lasted as long as
                  it did—and why it eventually collapsed. Asquith needed Venetia as an intellectual
                  sounding board and idealized confidante (<em>&quot;Mount Venetia,&quot;</em> he once
                  called her). Venetia enjoyed the proximity to power, the literary wit, and the
                  devotion of the Prime Minister, yet remained fundamentally detached. As she later
                  confided to{' '}
                  <Link
                    href="/edwin-montagu-precipice"
                    className="font-semibold text-accent-brown underline decoration-accent-brown/40 underline-offset-4 hover:text-navy"
                  >
                    Edwin Montagu
                  </Link>
                  , she felt <em>&quot;completely cold-blooded&quot;</em> and struggled under the growing weight of
                  Asquith&apos;s emotional demands.
                </p>
                <p>
                  Inside Downing Street, the attachment created palpable tension. Margot Asquith
                  disliked Venetia intensely, Violet Asquith was caught between her father and her
                  best friend, and Edwin Montagu—Asquith&apos;s Cabinet protégé who had been courting
                  Venetia for years—became alarmed both as a rival suitor and as a wartime minister.
                </p>
              </section>

              {/* Section 3 */}
              <section id="state-secrets" className="scroll-mt-20 space-y-5 border-t border-border-beige pt-12">
                <h2 className="text-3xl font-serif font-bold text-navy">
                  3. What State Secrets Did Asquith Reveal in the Letters?
                </h2>
                <div className="rounded-sm border-l-4 border-accent-amber/50 bg-white/70 p-5">
                  <p className="font-bold text-navy mb-1">
                    A Serious Wartime Security Breach: Cabinet papers, secret telegrams, and fleet plans.
                  </p>
                  <p className="text-sm leading-relaxed text-slate">
                    While Britain fought World War I, Asquith sent Venetia confidential military and
                    diplomatic intelligence through ordinary post—including carbon copies of official
                    telegrams, details of the Dardanelles expedition, and notes composed during live
                    Cabinet meetings.
                  </p>
                </div>
                <p>
                  Analysis of the 425+ core letters in the archive shows at least{' '}
                  <strong>15 letters written while Asquith was actively on duty</strong>: 4 composed
                  during Cabinet discussions, 3 during high-level committee meetings, and 6 written
                  from the Treasury Bench in the House of Commons. He solicited Venetia&apos;s opinion on
                  Cabinet appointments, strategic offensives, and disputes between Winston Churchill,
                  Lord Kitchener, and Admiral Fisher.
                </p>
                <p>
                  In one notorious August 1914 episode—dramatized in Robert Harris&apos;s novel{' '}
                  <Link
                    href="/precipice-fact-vs-fiction"
                    className="font-semibold text-accent-brown underline decoration-accent-brown/40 underline-offset-4 hover:text-navy"
                  >
                    <em>Precipice</em>
                  </Link>
                  —Asquith even admitted in a letter to rolling up a secret document and tossing it
                  out of his car window along Roehampton Lane during a drive with Venetia.
                </p>

                <figure className="my-6 overflow-hidden rounded-sm border border-border-beige bg-white p-3 shadow-sm">
                  <img
                    src="/letter_quote_January_13_1915.png"
                    alt="Excerpt from H.H. Asquith's letter to Venetia Stanley dated 13 January 1915"
                    className="block w-full h-auto rounded-sm"
                  />
                  <figcaption className="mt-2 text-xs italic text-stone-500">
                    An excerpt from Asquith&apos;s correspondence of 13 January 1915, illustrating the
                    blend of wartime high politics and personal intimacy.
                  </figcaption>
                </figure>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/chapter/asquith-state-secrets-venetia-stanley"
                    className="inline-flex items-center gap-2 rounded-sm border border-accent-brown/25 bg-accent-brown/90 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-navy"
                  >
                    <span>Read the Full State Secrets Breakdown</span>
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    href="/data-room"
                    className="inline-flex items-center gap-2 rounded-sm border border-border-beige bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-accent-green hover:text-accent-green"
                  >
                    <span>Explore Letter Analytics in the Data Room</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </section>

              {/* Section 4 */}
              <section id="venetias-replies" className="scroll-mt-20 space-y-5 border-t border-border-beige pt-12">
                <h2 className="text-3xl font-serif font-bold text-navy">
                  4. What Happened to Venetia Stanley&apos;s Replies?
                </h2>
                <p>
                  One of the defining mysteries of the archive is its asymmetry: we have hundreds of
                  Asquith&apos;s letters to Venetia, yet <strong>virtually none of her letters to him</strong>.
                  After she broke off the intimacy in May 1915, Asquith destroyed almost everything
                  she had written to him.
                </p>
                <p>
                  As a result, generations of readers encountered Venetia almost exclusively through
                  the distorting lens of Asquith&apos;s worship. Only by pairing Asquith&apos;s replies with
                  Venetia&apos;s surviving letters to Edwin Montagu (preserved at Trinity College,
                  Cambridge) can we see her actual temperament: witty, unsentimental, candid about
                  money and marriage, and sharply aware of her own emotional reserve.
                </p>
                <div className="flex flex-wrap gap-4 pt-1 text-sm font-semibold">
                  <Link
                    href="/venetia"
                    className="inline-flex items-center gap-1.5 text-accent-brown underline decoration-accent-brown/40 underline-offset-4 hover:text-navy"
                  >
                    <span>Read Venetia Stanley in her own words</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    href="/lab"
                    className="inline-flex items-center gap-1.5 text-accent-green underline decoration-accent-green/40 underline-offset-4 hover:text-navy"
                  >
                    <span>See our reconstructed Venetia replies in the Simulation Lab</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </section>

              {/* Section 5 */}
              <section id="may-1915" className="scroll-mt-20 space-y-5 border-t border-border-beige pt-12">
                <h2 className="text-3xl font-serif font-bold text-navy">
                  5. The May 1915 Breakup, the Shells Crisis &amp; Asquith&apos;s Political Fall
                </h2>
                <p>
                  In early 1915, Venetia enlisted as a trainee nurse at the London Hospital in
                  Whitechapel—stepping back from Asquith&apos;s daily orbit—and reconsidered long-standing
                  proposals from Edwin Montagu. On <strong>12 May 1915</strong>, she sent Asquith a
                  letter announcing her engagement to Montagu and her decision to convert to Judaism
                  to satisfy the Montagu family inheritance trust.
                </p>

                <QuoteCard date="12 May 1915" author="H.H. Asquith upon learning of Venetia's engagement">
                  &quot;As you know well, this breaks my heart. I could not bear to come and see you.
                  I can only pray God to bless you—and help me.&quot;
                </QuoteCard>

                <p>
                  The personal shock collided with a national political crisis. Three days later
                  (15 May 1915), First Sea Lord Admiral Fisher resigned over the failing Dardanelles
                  campaign; simultaneously, the <em>Daily Mail</em> exposed the{' '}
                  <Link
                    href="/chapter/shells-crisis-1915"
                    className="font-semibold text-accent-brown underline decoration-accent-brown/40 underline-offset-4 hover:text-navy"
                  >
                    Shells Scandal
                  </Link>
                  . Exhausted and emotionally shattered, Asquith agreed on 19 May 1915 to dissolve
                  Britain&apos;s last all-Liberal government and form a wartime Coalition with the
                  Conservatives.
                </p>
                <p>
                  While the breakup did not immediately end his premiership, it marked the turning
                  point of Asquith&apos;s authority. He stayed in Downing Street until{' '}
                  <strong>December 1916</strong>, when mounting casualties on the Somme, strategic
                  deadlock, and a Cabinet coup led by David Lloyd George finally forced him to resign.
                  For the full aftermath, explore our guides to the{' '}
                  <Link
                    href="/venetia-stanley-edwin-montagu-marriage"
                    className="font-semibold text-accent-brown underline decoration-accent-brown/40 underline-offset-4 hover:text-navy"
                  >
                    1915 marriage of Venetia Stanley and Edwin Montagu
                  </Link>{' '}
                  and{' '}
                  <Link
                    href="/venetia-stanley-after-1915"
                    className="font-semibold text-accent-brown underline decoration-accent-brown/40 underline-offset-4 hover:text-navy"
                  >
                    Venetia Stanley&apos;s later life after 1915
                  </Link>.
                </p>
              </section>

              {/* Section 6 */}
              <section id="archive" className="scroll-mt-20 space-y-5 border-t border-border-beige pt-12">
                <h2 className="text-3xl font-serif font-bold text-navy">
                  6. Where Are the Letters Kept Today — and How to Explore Them
                </h2>
                <p>
                  Venetia kept Asquith&apos;s letters throughout her life. After her death in 1948,
                  they passed through her daughter Judith Montagu and eventually into the{' '}
                  <strong>Bodleian Library at the University of Oxford</strong>. In 1982, historians
                  Michael and Eleanor Brock published the landmark scholarly edition{' '}
                  <em>H.H. Asquith: Letters to Venetia Stanley</em> (Oxford University Press), which
                  later served as the primary historical foundation for Robert Harris&apos;s 2024 novel{' '}
                  <Link
                    href="/precipice-fact-vs-fiction"
                    className="font-semibold text-accent-brown underline decoration-accent-brown/40 underline-offset-4 hover:text-navy"
                  >
                    <em>Precipice</em>
                  </Link>.
                </p>
                <p>
                  On The Venetia Project, you can read and search{' '}
                  <strong>431 indexed letters across 331 chronological days</strong>, trace every
                  historical figure Asquith mentioned, and compare the real correspondence directly
                  against historical events and fiction.
                </p>

                <div className="grid gap-4 pt-2 sm:grid-cols-2">
                  <RelatedLink
                    href="/archive_search"
                    label="Search the Letters Archive"
                    description="Search all 431 indexed Asquith–Venetia letters by person, topic, or keyword."
                  />
                  <RelatedLink
                    href="/precipice-fact-vs-fiction"
                    label="Precipice: Fact vs. Fiction"
                    description="See exactly where Robert Harris quoted Asquith's real letters and where he invented."
                  />
                  <RelatedLink
                    href="/venetia"
                    label="Venetia Stanley Biography (1887–1948)"
                    description="Her full life story, contemporary judgements, own words, and rare 1928 footage."
                  />
                  <RelatedLink
                    href="/venetia-stanley-edwin-montagu-marriage"
                    label="The 1915 Marriage & Conversion"
                    description="Why Venetia broke with Asquith to marry Edwin Montagu and convert to Judaism."
                  />
                  <RelatedLink
                    href="/edwin-montagu-precipice"
                    label="Edwin Montagu Biography"
                    description="The Liberal statesman, Secretary of State for India, and rival who married Venetia."
                  />
                </div>
              </section>

              {/* Section 7: FAQ */}
              <section id="faq" className="scroll-mt-20 space-y-6 border-t border-border-beige pt-12">
                <div>
                  <p className="mb-2 text-[10px] font-black uppercase tracking-[0.26em] text-accent-brown">
                    Source-Grounded FAQ
                  </p>
                  <h2 className="text-3xl font-serif font-bold text-navy">
                    Frequently Asked Questions About Asquith&apos;s Letters to Venetia Stanley
                  </h2>
                </div>

                <div className="space-y-4">
                  {faqItems.map((item) => (
                    <div
                      key={item.question}
                      className="rounded-sm border border-border-beige bg-white/80 p-5 shadow-sm"
                    >
                      <h3 className="font-serif text-lg font-bold text-navy">
                        {item.question}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
