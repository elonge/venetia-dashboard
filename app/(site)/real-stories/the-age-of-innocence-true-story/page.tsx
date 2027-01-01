"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink, List, Scale } from "lucide-react";
import MobileJumpNav from "@/components/real-stories/MobileJumpNav";

const SOURCE_LINK_CLASS =
  "font-semibold text-accent-brown underline decoration-accent-brown/30 underline-offset-4 hover:text-navy";

function QuestionHeading({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <h2
      id={id}
      className="scroll-mt-20 mb-4 font-serif text-[1.75rem] font-semibold leading-tight text-accent-brown md:text-[1.95rem]"
    >
      {children}
    </h2>
  );
}

function ShortAnswer({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 rounded-sm border-l-4 border-accent-green/30 bg-white/50 p-6">
      <p className="m-0 font-bold text-navy">The Short Answer: {children}</p>
    </div>
  );
}

function HistoricalDivider({ icon = "flourish" }: { icon?: "flourish" | "nib" | "diamond" }) {
  const [isVisible, setIsVisible] = useState(false);
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (dividerRef.current) observer.observe(dividerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={dividerRef}
      className={`flex transform items-center justify-center py-12 text-stone-900 transition-all duration-1000 ${
        isVisible ? "translate-y-0 opacity-40" : "translate-y-4 opacity-0"
      }`}
      aria-hidden="true"
    >
      <div className="mr-4 hidden h-px w-12 bg-current opacity-50 md:block" />
      {icon === "nib" && (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2C12 2 4.5 9 4.5 15C4.5 19.5 7.5 22 12 22C16.5 22 19.5 19.5 19.5 15C19.5 9 12 2 12 2Z" />
          <path d="M12 2V13M12 22C12 22 10 18 10 15M12 22C12 22 14 18 14 15" />
        </svg>
      )}
      {icon === "flourish" && (
        <svg width="42" height="14" viewBox="0 0 42 14" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M21 7C26 7 28 2 33 2C38 2 41 5 41 7C41 9 38 12 33 12C28 12 26 7 21 7Z" />
          <path d="M21 7C16 7 14 2 9 2C4 2 1 5 1 7C1 9 4 12 9 12C14 12 16 7 21 7Z" />
          <circle cx="21" cy="7" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      )}
      {icon === "diamond" && (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M12 2 22 12 12 22 2 12 12 2Z" />
          <path d="M12 6 18 12 12 18 6 12 12 6Z" />
        </svg>
      )}
      <div className="ml-4 hidden h-px w-12 bg-current opacity-50 md:block" />
    </div>
  );
}

const SECTIONS = [
  { id: "true-story", title: "True Story?" },
  { id: "setting-year", title: "What Year Is It Set In?" },
  { id: "cast-real-people", title: "Cast & Real Inspirations" },
  { id: "divorce-law", title: "1870s Divorce Scandal" },
  { id: "four-hundred", title: "Rules & The Four Hundred" },
  { id: "edith-wharton", title: "Edith Wharton & Her Letters" },
  { id: "gilded-age-connection", title: "Connection to The Gilded Age" },
];

const MOBILE_JUMP_ITEMS = [
  { id: "true-story", label: "True Story" },
  { id: "setting-year", label: "1870s Setting" },
  { id: "cast-real-people", label: "Cast & Real People" },
  { id: "divorce-law", label: "Divorce Law" },
  { id: "four-hundred", label: "The Four Hundred" },
  { id: "edith-wharton", label: "Wharton’s Letters" },
  { id: "gilded-age-connection", label: "The Gilded Age" },
];

const CAST_ROWS = [
  {
    character: "Countess Ellen Olenska",
    actor: "Camila Morrone",
    status: "Fictional character",
    basis:
      "Not a documented historical countess; echoes Europeanized American women who returned from unhappy marriages and carries emotional parallels to Edith Wharton’s own conflict with Old New York.",
  },
  {
    character: "Newland Archer",
    actor: "Ben Radcliffe",
    status: "Fictional character",
    basis:
      "Invented young Old New York lawyer torn between convention and personal freedom, shaped by the real legal and social world Wharton observed growing up.",
  },
  {
    character: "May Welland",
    actor: "Kristine Froseth",
    status: "Fictional character",
    basis:
      "Embodies the sheltered, socially formidable debutante ideal of 1870s New York rather than one documented individual.",
  },
  {
    character: "Mrs. Manson Mingott",
    actor: "Margo Martindale",
    status: "Modeled on a real relative",
    basis:
      "Widely linked to Edith Wharton’s formidable great-aunt Mary Mason Jones (1801–1891), who famously built her white marble houses at 57th Street and Fifth Avenue far uptown of fashionable society.",
  },
];

const COMPARISON_ROWS = [
  ["Decade", "Early 1870s (with a later epilogue around 1900)", "1880s (Season 4 culminates in October 1886)"],
  ["Social center", "Established Old New York families defending inherited norms", "Old money clashing openly with new industrial fortunes"],
  ["Opera house", "Academy of Music (14th Street, 18 exclusive boxes)", "Metropolitan Opera House (opened 1883, 122 boxes)"],
  ["Core tension", "Marriage, divorce, duty and quiet social ostracism", "Railroads, finance, mansions and public social conquest"],
  ["Literary vs. TV origin", "Edith Wharton’s 1920 Pulitzer-winning novel, adapted for Netflix", "Original historical drama created by Julian Fellowes for HBO"],
];

export default function AgeOfInnocenceTrueStoryPage() {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-20% 0% -35% 0%" }
    );

    SECTIONS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="relative h-full bg-page-bg">
      <div className="mx-auto flex max-w-7xl gap-12 px-6 py-12">
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-12 space-y-8">
            <div className="flex items-center gap-2 border-b border-stone-200 pb-4 text-[10px] font-bold uppercase tracking-widest text-stone-400">
              <List size={14} />
              <span>Historical Guide</span>
            </div>
            <nav className="flex flex-col gap-4" aria-label="On this page">
              {SECTIONS.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => scrollTo(section.id)}
                  className={`cursor-pointer text-left text-sm transition-all duration-300 hover:text-accent-green ${
                    activeId === section.id
                      ? "translate-x-1 font-bold text-accent-green"
                      : "font-medium text-stone-500"
                  }`}
                >
                  {section.title}
                </button>
              ))}
            </nav>
            <div className="space-y-3 border-t border-stone-200 pt-8">
              <Link
                href="/real-stories/the-gilded-age-season-4-fact-vs-fiction"
                className="group flex items-center gap-2 text-xs font-bold text-navy transition-colors hover:text-accent-green"
              >
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                The Gilded Age: Fact vs. Fiction
              </Link>
              <Link
                href="/real-stories/the-education-of-jane-cumming"
                className="group flex items-center gap-2 text-xs font-bold text-navy transition-colors hover:text-accent-green"
              >
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                The Education of Jane Cumming
              </Link>
              <Link
                href="/real-stories/the-countess-of-monte-cristo-true-story"
                className="group flex items-center gap-2 text-xs font-bold text-navy transition-colors hover:text-accent-green"
              >
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                The Countess of Monte Cristo
              </Link>
            </div>
          </div>
        </aside>

        <main className="min-w-0 max-w-3xl flex-1">
          <article className="prose prose-lg prose-headings:text-navy prose-li:text-slate prose-p:text-navy">
            <header className="mb-12">
              <div className="flex flex-col gap-7 md:flex-row md:items-start">
                <div className="flex-1">
                  <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-brown">
                    <BookOpen size={14} aria-hidden="true" />
                    <span>Real Stories • Historical Guide</span>
                  </div>
                  <h1 className="mb-6 font-serif text-4xl font-bold text-navy md:text-5xl">
                    <em>The Age of Innocence</em>{" "}
                    <span className="mt-2 block text-3xl font-normal md:text-4xl">
                      The Real History Behind Netflix&apos;s Series
                    </span>
                  </h1>
                  <p className="font-serif text-xl italic text-navy/80">
                    The 1870s New York society, strict divorce laws, real-life family models and Edith Wharton&apos;s own world behind the novel and limited series.
                  </p>
                  <div className="mt-5 border-l-2 border-accent-brown bg-stone-100/90 p-4 text-sm text-navy/85 not-italic">
                    <span className="font-bold text-navy">Release note:</span>{" "}
                    Netflix&apos;s eight-episode limited series, written and showrun by Emma Frost, premieres on 18 February 2027. This guide examines the real 1870s history and Edith Wharton&apos;s novel; a verified book-versus-Netflix comparison will be added immediately after release.
                  </div>
                  <p className="mt-5 text-sm text-stone-600">Published and fact-checked 1 January 2027.</p>
                </div>
                <figure className="not-prose hidden border-4 border-[#FDFBF7] shadow-md md:block md:w-[150px] md:shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/b/bc/Edith_Newbold_Jones_Wharton_%28cropped%29.jpg"
                    alt="Portrait of novelist Edith Wharton"
                    width="920"
                    height="1210"
                    className="block h-auto w-full rounded-sm"
                  />
                  <figcaption className="mt-2 text-sm italic text-stone-500">
                    Edith Wharton, who grew up inside Old New York.
                  </figcaption>
                </figure>
              </div>
            </header>

            <MobileJumpNav
              items={MOBILE_JUMP_ITEMS}
              pageSlug="the-age-of-innocence-true-story"
            />

            <div className="space-y-12">
              <section aria-labelledby="true-story">
                <QuestionHeading id="true-story">
                  Is <em>The Age of Innocence</em> Based on a True Story?
                </QuestionHeading>
                <ShortAnswer>
                  No—Newland Archer, May Welland and Countess Ellen Olenska are fictional characters from Edith Wharton&apos;s 1920 novel. What is real is the 1870s New York society, legal system and family world Wharton grew up inside and reconstructed from memory.
                </ShortAnswer>
                <p>
                  Because Netflix&apos;s 2027 limited series arrives alongside historical dramas like <em>The Gilded Age</em>, many viewers wonder whether Ellen Olenska&apos;s scandal actually happened. The love triangle itself is fiction. Wharton published{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.gutenberg.org/ebooks/541" target="_blank" rel="noopener noreferrer">
                    <em>The Age of Innocence</em> <ExternalLink className="inline" size={13} />
                  </a>{" "}
                  in 1920—fifty years after the decade it depicts—and won the 1921 Pulitzer Prize for the Novel (the category was renamed Fiction in 1947), becoming the first woman to receive the award.
                </p>
                <p>
                  The clearest way to understand the series is across three distinct layers:
                </p>
                <div className="not-prose mt-5 grid gap-4 md:grid-cols-3">
                  <div className="rounded-sm border border-stone-200 bg-white/70 p-4">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-accent-green">
                      1. Real 1870s New York
                    </p>
                    <p className="text-sm leading-relaxed text-navy/85">
                      The Academy of Music, New York&apos;s adultery-only divorce statute, uptown real estate shifts on Fifth Avenue, Newport summers and rigid Knickerbocker etiquette were documented historical realities.
                    </p>
                  </div>
                  <div className="rounded-sm border border-stone-200 bg-white/70 p-4">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-accent-brown">
                      2. Wharton&apos;s 1920 novel
                    </p>
                    <p className="text-sm leading-relaxed text-navy/85">
                      Wharton invented the Archer, Welland and Mingott drama, weaving in family models—most famously her great-aunt Mary Mason Jones—and emotional echoes of her own marriage and divorce.
                    </p>
                  </div>
                  <div className="rounded-sm border border-stone-200 bg-white/70 p-4">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-stone-500">
                      3. Netflix&apos;s 2027 series
                    </p>
                    <p className="text-sm leading-relaxed text-navy/85">
                      Emma Frost&apos;s eight-episode adaptation reinterprets Wharton&apos;s novel for modern audiences. Verified scene-by-scene changes from the book and the 1993 film will follow after the 18 February 2027 premiere.
                    </p>
                  </div>
                </div>
              </section>

              <HistoricalDivider icon="nib" />

              <section aria-labelledby="setting-year">
                <QuestionHeading id="setting-year">
                  What Year Is <em>The Age of Innocence</em> Set In?
                </QuestionHeading>
                <ShortAnswer>
                  <em>The Age of Innocence</em> begins in the early 1870s—opening on a January evening at New York&apos;s Academy of Music—before its final chapter jumps roughly a quarter-century ahead to turn-of-the-century Paris around 1900.
                </ShortAnswer>
                <p>
                  Wharton deliberately avoided pinning Chapter 1 to a single calendar year, writing simply &ldquo;on a January evening of the early seventies,&rdquo; while anchoring the story in unmistakable period details: Swedish soprano Christine Nilsson singing Gounod&apos;s <em>Faust</em> at the Academy of Music on 14th Street, horse-drawn brown coupés, and the still-unbuilt upper reaches of Fifth Avenue above 50th Street.
                </p>
                <p>
                  That early-1870s setting is crucial. It sits roughly a decade <em>before</em> the 1880s boom dramatized in HBO&apos;s <em>The Gilded Age</em>—a brief moment when older Dutch- and English-descended New York families still believed their unspoken social rules could hold back the new industrial fortunes rising around them.
                </p>
              </section>

              <HistoricalDivider icon="flourish" />

              <section aria-labelledby="cast-real-people">
                <QuestionHeading id="cast-real-people">
                  Were Ellen Olenska, Newland Archer and May Welland Real People?
                </QuestionHeading>
                <ShortAnswer>
                  Countess Ellen Olenska, Newland Archer and May Welland were not real historical individuals, though Mrs. Manson-Mingott is widely linked to Edith Wharton&apos;s real great-aunt, Mary Mason Jones.
                </ShortAnswer>
                <p>
                  In Netflix&apos;s limited series, announced on{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.netflix.com/tudum/articles/the-age-of-innocence-limited-series-edith-wharton-cast-photos" target="_blank" rel="noopener noreferrer">
                    Netflix Tudum <ExternalLink className="inline" size={13} />
                  </a>
                  , the central love triangle and the formidable matriarch around them map onto Wharton&apos;s real-world social memory as follows:
                </p>
                <div className="not-prose mt-6 space-y-3 md:hidden">
                  {CAST_ROWS.map((row) => (
                    <div key={row.character} className="rounded-sm border border-stone-200 bg-white/70 p-4 text-sm text-navy">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-navy">{row.character}</p>
                        <span className="text-xs font-semibold text-accent-brown">{row.status}</span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-stone-500">Played by {row.actor}</p>
                      <p className="mt-2 leading-relaxed text-navy/80">{row.basis}</p>
                    </div>
                  ))}
                </div>
                <div className="not-prose mt-6 hidden overflow-x-auto rounded-sm border border-stone-200 bg-white/60 md:block">
                  <table className="w-full min-w-[620px] border-collapse text-left text-sm text-navy">
                    <thead className="bg-navy text-white">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Character</th>
                        <th className="px-4 py-3 font-semibold">Netflix Actor</th>
                        <th className="px-4 py-3 font-semibold">Historical status</th>
                        <th className="px-4 py-3 font-semibold">Real-world inspiration</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CAST_ROWS.map((row) => (
                        <tr key={row.character} className="border-t border-stone-200 align-top">
                          <td className="px-4 py-3 font-semibold">{row.character}</td>
                          <td className="px-4 py-3 text-navy/90">{row.actor}</td>
                          <td className="px-4 py-3 text-accent-brown">{row.status}</td>
                          <td className="px-4 py-3 leading-relaxed text-navy/80">{row.basis}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-5">
                  The clearest documented real-life portrait is <strong>Mrs. Manson Mingott</strong> (played by Margo Martindale). As{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://edithwharton.org/writing-the-age-of-innocence-tour/" target="_blank" rel="noopener noreferrer">
                    The Mount&apos;s historical guide to the novel <ExternalLink className="inline" size={13} />
                  </a>{" "}
                  notes, Edith Wharton&apos;s great-aunt, <strong>Mary Mason Jones</strong> (1801–1891), defied fashionable New York around 1869–1870 by building &ldquo;Marble Row,&rdquo; a block of pale marble mansions on Fifth Avenue between 57th and 58th Streets when the neighborhood was still surrounded by quarries and empty lots. Wharton transferred that exact real-estate gamble directly into Mrs. Mingott&apos;s solitary uptown house, waiting calmly for fashionable New York to catch up to her doorstep.
                </p>
                <h3 id="ellen-olenska-wharton" className="mt-8 mb-3 font-serif text-xl font-semibold text-navy">
                  Was Ellen Olenska Based on Edith Wharton?
                </h3>
                <p>
                  Not literally, though the parallels are unmistakable. No single European countess matches <strong>Ellen Olenska</strong>, and Wharton invented her biography, Polish marriage and family web. Yet Ellen voices the same friction Wharton experienced personally: a woman shaped by European culture who found Old New York&apos;s conformity suffocating and who later faced the social consequences of leaving an unhappy marriage. Similarly, <strong>Newland Archer</strong> and <strong>May Welland</strong> are fictional characters created to dramatize the collision between personal freedom and tribal loyalty rather than portraits of documented individuals.
                </p>
              </section>

              <HistoricalDivider icon="diamond" />

              <section aria-labelledby="divorce-law">
                <QuestionHeading id="divorce-law">
                  Why Was Divorce Such a Scandal in 1870s New York?
                </QuestionHeading>
                <ShortAnswer>
                  Both law and social custom worked against Ellen Olenska: New York permitted absolute divorce only on the ground of adultery, and even where the law allowed relief, Old New York society punished public marital scandals with ostracism.
                </ShortAnswer>
                <p>
                  Historically, New York maintained an unusually narrow legal pathway to divorce. Under a state statute enacted in <strong>1787</strong>—which remained largely unchanged until <strong>1966</strong>—adultery was the <em>only</em> legal ground for an absolute divorce in New York courts; cruelty, desertion and incompatibility were not sufficient to dissolve a marriage.
                </p>
                <p>
                  Yet Wharton is careful to separate legal possibilities from social reality. In{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.gutenberg.org/files/541/541-h/541-h.htm" target="_blank" rel="noopener noreferrer">
                    Chapter XII of the novel <ExternalLink className="inline" size={13} />
                  </a>
                  , Newland Archer tells Ellen plainly: <em>&ldquo;Our legislation favours divorce—our social customs don&apos;t.&rdquo;</em> The real threat to Ellen is not only the narrow legal ground, but what contesting a case would unleash: Count Olenski&apos;s counter-accusations regarding her flight with his secretary, lurid newspaper coverage, and the permanent social exile of both Ellen and her relatives.
                </p>
                <div className="not-prose mt-6 rounded-sm border border-stone-200 bg-stone-100/80 p-5">
                  <div className="flex items-start gap-4">
                    <Scale className="mt-1 shrink-0 text-accent-brown" size={22} aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-navy/85">
                      That tension between legal rights, public counter-charges and unspoken family pressure is why senior partner Mr. Letterblair urges the family to keep Ellen out of court—protecting the Mingotts&apos; social standing at the expense of Ellen&apos;s freedom.
                    </p>
                  </div>
                </div>
              </section>

              <HistoricalDivider icon="nib" />

              <section aria-labelledby="four-hundred">
                <QuestionHeading id="four-hundred">
                  Did Mrs. Astor&apos;s &ldquo;Four Hundred&rdquo; Already Exist in <em>The Age of Innocence</em>?
                </QuestionHeading>
                <ShortAnswer>
                  No—Ward McAllister&apos;s famous list of the &ldquo;Four Hundred&rdquo; was published in 1892, roughly twenty years after the novel&apos;s early-1870s setting, though the closed-circle social rules behind it were already firmly in place.
                </ShortAnswer>
                <p>
                  Modern summaries often fold <em>The Age of Innocence</em> into the legend of Mrs. Astor&apos;s &ldquo;Four Hundred,&rdquo; the supposed number of people who could fit inside Caroline Astor&apos;s ballroom. Historically, that exact phrase belongs to a later moment: society arbiter Ward McAllister gave his list of New York&apos;s social elite to the <em>New York Times</em> in February 1892, as preserved in{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://research.bowdoin.edu/zorina-khan/files/2021/10/top-400-in-new-york.pdf" target="_blank" rel="noopener noreferrer">
                    Bowdoin College&apos;s copy of the published list <ExternalLink className="inline" size={13} />
                  </a>.
                </p>
                <p>
                  In the early 1870s of Wharton&apos;s story, New York&apos;s elite was even smaller and quieter. Power was policed through unspoken rituals rather than newspaper lists: leaving calling cards at the right doors, holding an inherited box at the Academy of Music, spending summers at Newport, and enforcing collective silence whenever someone broke the code. When Old New York wants to push Ellen Olenska out, nobody raises a voice—they simply stop inviting her, or stage a polite farewell dinner that makes departure feel inevitable.
                </p>
              </section>

              <HistoricalDivider icon="flourish" />

              <section aria-labelledby="edith-wharton">
                <QuestionHeading id="edith-wharton">
                  How Much Did Edith Wharton Draw From Her Own Life?
                </QuestionHeading>
                <ShortAnswer>
                  A great deal. Born Edith Newbold Jones in 1862, Wharton grew up inside Old New York, endured an unhappy marriage, had a passionate secret affair with journalist William Morton Fullerton, and divorced her husband in 1913.
                </ShortAnswer>
                <figure className="not-prose my-5 flex items-center gap-4 rounded-sm border border-stone-200 bg-white/70 p-3 md:hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/b/bc/Edith_Newbold_Jones_Wharton_%28cropped%29.jpg"
                    alt="Portrait of novelist Edith Wharton"
                    width="920"
                    height="1210"
                    className="h-24 w-auto shrink-0 rounded-sm border border-stone-200"
                  />
                  <figcaption className="text-xs italic leading-relaxed text-stone-600">
                    Edith Wharton (1862–1937), who grew up inside the Old New York society she later satirized and mourned.
                  </figcaption>
                </figure>
                <p>
                  Wharton did not write about 1870s New York as an outsider; she was born into one of its wealthiest, oldest families. As{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.edithwharton.org/discover/edith-wharton/" target="_blank" rel="noopener noreferrer">
                    The Mount (Edith Wharton&apos;s Home) <ExternalLink className="inline" size={13} />
                  </a>{" "}
                  documents, she spent much of her childhood between New York, Newport and Europe before marrying Boston sportsman Edward &ldquo;Teddy&rdquo; Wharton in 1885.
                </p>
                <p>
                  That marriage gradually collapsed under Teddy&apos;s severe depression and financial misconduct. Between 1908 and 1910 in Paris, Edith experienced a passionate, clandestine affair with American journalist <strong>William Morton Fullerton</strong>—a late awakening to emotional and physical intimacy that reshaped her writing. She permanently settled in France and formally divorced Teddy Wharton in 1913, at a time when divorce still carried heavy stigma in her New York circle.
                </p>
                <h3 id="wharton-letters-netflix" className="mt-8 mb-3 font-serif text-xl font-semibold text-navy">
                  How Did Edith Wharton&apos;s Love Letters Influence Netflix&apos;s Adaptation?
                </h3>
                <p>
                  Wharton&apos;s private archive directly shaped the creative direction of the 2027 limited series. In her November 2026{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.vanityfair.com/story/age-of-innocence-netflix-first-look" target="_blank" rel="noopener noreferrer">
                    <em>Vanity Fair</em> first-look interview <ExternalLink className="inline" size={13} />
                  </a>
                  , showrunner Emma Frost explained that studying Wharton&apos;s candid love letters to William Morton Fullerton—alongside Wharton&apos;s bolder, unpublished early drafts and alternate endings—convinced her that the novelist was far less buttoned-up than her 1920 published text or Martin Scorsese&apos;s restrained 1993 film might suggest. Netflix&apos;s adaptation draws on that archival contrast to bring the hidden physical and emotional urgency of Wharton&apos;s private writing to the surface.
                </p>
                <p>
                  Writing <em>The Age of Innocence</em> in France after World War I, Wharton looked back at the vanished 1870s world of her youth with both sharp satire and unexpected tenderness—understanding from personal experience both the comfort of belonging and the cost of breaking free.
                </p>
              </section>

              <HistoricalDivider icon="diamond" />

              <section aria-labelledby="gilded-age-connection">
                <QuestionHeading id="gilded-age-connection">
                  How Does <em>The Age of Innocence</em> Connect to <em>The Gilded Age</em>?
                </QuestionHeading>
                <ShortAnswer>
                  They depict consecutive chapters of the same New York social battle: <em>The Age of Innocence</em> shows Old New York still ruling from the Academy of Music in the 1870s, while <em>The Gilded Age</em> dramatizes the 1880s revolt that built the Metropolitan Opera.
                </ShortAnswer>
                <p>
                  The clearest real-world bridge between the two series is opera. In the early 1870s, Old New York fiercely guarded the tiny number of private boxes—just 18—at the Academy of Music on 14th Street, the exact venue where Newland Archer watches Christine Nilsson in <em>Faust</em> and spots Countess Olenska in the Mingott box.
                </p>
                <p>
                  When newly rich industrial dynasties such as the Vanderbilts were shut out of those boxes a decade later, they funded a rival house of their own. As the{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://mappingnyc.mcny.org/o/mcny/s/e728bab2-f724-40fd-aded-79a521fdf934/i/cfd75c0a-45bd-401d-adc0-5c2546275194" target="_blank" rel="noopener noreferrer">
                    Museum of the City of New York documents <ExternalLink className="inline" size={13} />
                  </a>
                  , the original Metropolitan Opera House opened in October 1883 with 122 boxes—shifting New York&apos;s social center uptown and eclipsing the old Academy of Music. To see how that new industrial elite went on to reshape Fifth Avenue and national politics just a few years later in 1886, read{" "}
                  <Link href="/real-stories/the-gilded-age-season-4-fact-vs-fiction" className={SOURCE_LINK_CLASS}>
                    our fact-vs-fiction guide to <em>The Gilded Age</em> Season 4
                  </Link>{" "}
                  (covering Grover Cleveland, Rockefeller, the Vanderbilts and Old New York&apos;s Agnes van Rhijn).
                </p>
                <div className="not-prose mt-6 overflow-x-auto rounded-sm border border-stone-200 bg-white/60">
                  <table className="w-full min-w-[580px] border-collapse text-left text-sm text-navy">
                    <thead className="bg-navy text-white">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Dimension</th>
                        <th className="px-4 py-3 font-semibold"><em>The Age of Innocence</em></th>
                        <th className="px-4 py-3 font-semibold"><em>The Gilded Age</em></th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARISON_ROWS.map(([dimension, innocence, gilded]) => (
                        <tr key={dimension} className="border-t border-stone-200 align-top">
                          <td className="px-4 py-3 font-semibold">{dimension}</td>
                          <td className="px-4 py-3 leading-relaxed text-navy/85">{innocence}</td>
                          <td className="px-4 py-3 leading-relaxed text-navy/85">{gilded}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

            <section className="mt-16 border-t border-stone-200 pt-8" aria-labelledby="sources-heading">
              <h2 id="sources-heading" className="mb-4 font-serif text-2xl font-semibold text-navy">
                Sources and further reading
              </h2>
              <ul className="not-prose mt-5 grid gap-3 text-sm">
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://www.vanityfair.com/story/age-of-innocence-netflix-first-look" target="_blank" rel="noopener noreferrer">
                    <em>Vanity Fair</em>: Emma Frost on Netflix&apos;s <em>The Age of Innocence</em> and Wharton&apos;s archives <ExternalLink className="inline" size={13} />
                  </a>
                </li>
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://www.netflix.com/tudum/articles/the-age-of-innocence-limited-series-edith-wharton-cast-photos" target="_blank" rel="noopener noreferrer">
                    Netflix Tudum: <em>The Age of Innocence</em> limited series announcement and cast <ExternalLink className="inline" size={13} />
                  </a>
                </li>
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://www.gutenberg.org/files/541/541-h/541-h.htm" target="_blank" rel="noopener noreferrer">
                    Project Gutenberg: Edith Wharton, <em>The Age of Innocence</em> (1920 full text) <ExternalLink className="inline" size={13} />
                  </a>
                </li>
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://edithwharton.org/writing-the-age-of-innocence-tour/" target="_blank" rel="noopener noreferrer">
                    The Mount: <em>Writing The Age of Innocence</em> and Edith Wharton&apos;s real-life models <ExternalLink className="inline" size={13} />
                  </a>
                </li>
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://www.edithwharton.org/discover/edith-wharton/" target="_blank" rel="noopener noreferrer">
                    The Mount: Biography of Edith Wharton <ExternalLink className="inline" size={13} />
                  </a>
                </li>
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://research.bowdoin.edu/zorina-khan/files/2021/10/top-400-in-new-york.pdf" target="_blank" rel="noopener noreferrer">
                    Bowdoin College: Original 1892 <em>New York Times</em> &ldquo;Four Hundred&rdquo; list <ExternalLink className="inline" size={13} />
                  </a>
                </li>
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://mappingnyc.mcny.org/o/mcny/s/e728bab2-f724-40fd-aded-79a521fdf934/i/cfd75c0a-45bd-401d-adc0-5c2546275194" target="_blank" rel="noopener noreferrer">
                    Museum of the City of New York: Academy of Music vs. the 1883 Metropolitan Opera <ExternalLink className="inline" size={13} />
                  </a>
                </li>
              </ul>
            </section>

            <footer className="mt-16 border-t border-stone-200 pt-8 text-center md:mt-20 md:pt-10 md:text-left">
              <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-stone-400">
                Continue Exploring the Real Stories
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
                <Link
                  href="/real-stories/the-gilded-age-season-4-fact-vs-fiction"
                  className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start"
                >
                  <span className="block font-bold text-navy group-hover:text-accent-green">
                    The Gilded Age: Fact vs. Fiction
                  </span>
                  <span className="text-xs text-stone-500">
                    The 1880s New York world, real people and Season 4 finale.
                  </span>
                </Link>
                <Link
                  href="/real-stories/the-education-of-jane-cumming"
                  className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start"
                >
                  <span className="block font-bold text-navy group-hover:text-accent-green">
                    The Education of Jane Cumming
                  </span>
                  <span className="text-xs text-stone-500">
                    The 1810 Edinburgh court case and real lives behind the film.
                  </span>
                </Link>
                <Link
                  href="/sisi/the-empress-fact-vs-fiction"
                  className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start"
                >
                  <span className="block font-bold text-navy group-hover:text-accent-green">
                    The Empress: Fact vs. Fiction
                  </span>
                  <span className="text-xs text-stone-500">
                    Netflix&apos;s series checked against the surviving Habsburg record.
                  </span>
                </Link>
              </div>
            </footer>
          </article>
        </main>
      </div>
    </div>
  );
}
