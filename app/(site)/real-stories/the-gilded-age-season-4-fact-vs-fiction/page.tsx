"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  List,
} from "lucide-react";
import BooksCard from "@/components/gilded-age/BooksCard";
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

function HistoricalDivider({ icon = "flourish" }: { icon?: "flourish" | "diamond" }) {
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
      {icon === "flourish" ? (
        <svg width="42" height="14" viewBox="0 0 42 14" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M21 7C26 7 28 2 33 2C38 2 41 5 41 7C41 9 38 12 33 12C28 12 26 7 21 7Z" />
          <path d="M21 7C16 7 14 2 9 2C4 2 1 5 1 7C1 9 4 12 9 12C14 12 16 7 21 7Z" />
          <circle cx="21" cy="7" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      ) : (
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
  { id: "season-4-year", title: "What Year Is Season 4?" },
  { id: "real-characters", title: "Who Was Real?" },
  { id: "finale-history", title: "The Finale" },
  { id: "russells-vanderbilts", title: "Russells, Vanderbilts & Gould" },
  { id: "agnes-van-rhijn", title: "Agnes van Rhijn" },
  { id: "presidential-dinner", title: "The Presidential Dinner" },
  { id: "hudson-river-bridge", title: "Bridge & Rockefeller" },
  { id: "laudanum", title: "Laudanum" },
  { id: "ladies-home-journal", title: "Ladies’ Home Journal" },
  { id: "webster-hall", title: "Webster Hall" },
  { id: "peggy-speech", title: "Peggy’s Speech" },
  { id: "social-rules", title: "Social Rules" },
  { id: "changes", title: "What HBO Changed" },
  { id: "what-happened-next", title: "What Happened Next?" },
];

const MOBILE_JUMP_ITEMS = [
  { id: "season-4-year", label: "1886" },
  { id: "real-characters", label: "Real Characters" },
  { id: "russells-vanderbilts", label: "The Russells" },
  { id: "agnes-van-rhijn", label: "Agnes van Rhijn" },
  { id: "finale-history", label: "Finale" },
  { id: "peggy-speech", label: "Peggy" },
  { id: "hudson-river-bridge", label: "The Bridge" },
];

const characterRows = [
  ["Grover Cleveland", "Real person", "President from March 1885; he presided over the Statue of Liberty dedication in 1886."],
  ["Daniel Manning", "Real person", "Cleveland’s Treasury secretary and a New York political ally."],
  ["John D. Rockefeller", "Real person", "Standard Oil’s dominant organizer; not a disguised member of the Russell family."],
  ["Laura Spelman Rockefeller", "Real person", "Rockefeller’s wife, an educator and philanthropist."],
  ["Andrew Carnegie", "Real person", "Steel industrialist and, by the mid-1880s, one of America’s best-known businessmen."],
  ["William M. Evarts", "Real person", "Lawyer, former secretary of state and U.S. senator for New York from 1885."],
  ["Louisa Knapp Curtis", "Real person", "The first editor of the Ladies’ Home Journal."],
  ["Caroline and Carrie Astor", "Real people", "The society leader Mrs. Astor and her youngest daughter."],
  ["Frances E. W. Harper", "Real person", "Writer, lecturer, abolitionist and women’s-rights advocate."],
  ["Frederick Douglass", "Real person", "Abolitionist, author and federal officeholder—but he was in Europe during the 1886 dedication."],
  ["Bertha, George and Gladys Russell", "Fictional composites", "They echo Vanderbilt history and other robber-baron families without mapping onto one family exactly."],
  ["Agnes, Ada, Marian and Oscar", "Fictional characters", "The van Rhijn–Brook household is invented."],
  ["Peggy Scott and Jack Trotter", "Fictional characters", "Their lives are invented; Peggy’s dedication speech and Jack’s invention are tied to real historical debates."],
];

export default function GildedAgeSeason4FactVsFictionPage() {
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
              <span>Frequently Asked Questions</span>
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
              <Link href="/real-stories/the-age-of-innocence-true-story" className="group flex items-center gap-2 text-xs font-bold text-navy transition-colors hover:text-accent-green">
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                The Age of Innocence: Real History
              </Link>
              <Link href="/sisi/the-empress-fact-vs-fiction" className="group flex items-center gap-2 text-xs font-bold text-navy transition-colors hover:text-accent-green">
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                The Empress: Fact vs. Fiction
              </Link>
              <Link href="/real-stories/the-education-of-jane-cumming" className="group flex items-center gap-2 text-xs font-bold text-navy transition-colors hover:text-accent-green">
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                The Education of Jane Cumming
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
                    <em>The Gilded Age</em> Season 4{" "}
                    <span className="mt-2 block text-3xl font-normal md:text-4xl">Fact vs. Fiction</span>
                  </h1>
                  <p className="font-serif text-xl italic text-navy/80">
                    Who was real, who was invented, and what actually happened in 1880s New York.
                  </p>
                  <div className="mt-5 border-l-2 border-accent-brown bg-stone-100/90 p-4 text-sm text-navy/85 not-italic">
                    <span className="font-bold text-navy">Spoiler note:</span>{" "}
                    This guide covers all eight episodes, including the Season 4 finale, “Break the Glass.”
                  </div>
                  <p className="mt-5 text-sm text-stone-600">Published 19 December 2026. Updated 1 January 2027.</p>
                </div>
                <figure className="not-prose w-full border-4 border-[#FDFBF7] shadow-md md:w-[150px] md:shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Grover_Cleveland_Portrait.jpg"
                    alt="Portrait of President Grover Cleveland"
                    width="717"
                    height="1019"
                    className="block h-auto w-full rounded-sm"
                  />
                  <figcaption className="mt-2 text-sm italic text-stone-500">
                    Grover Cleveland, one of Season 4’s real figures.
                  </figcaption>
                </figure>
              </div>
            </header>

            <MobileJumpNav
              items={MOBILE_JUMP_ITEMS}
              pageSlug="the-gilded-age-season-4-fact-vs-fiction"
            />

            <div className="space-y-12">
              <section aria-labelledby="season-4-year">
                <QuestionHeading id="season-4-year">What Year Is <em>The Gilded Age</em> Season 4 Set In?</QuestionHeading>
                <ShortAnswer>Season 4 is set in 1886. The finale, “Break the Glass,” takes place around the Statue of Liberty’s dedication on 28 October 1886.</ShortAnswer>
                <p>
                  Why does 1885 come up? Julian Fellowes and Sonja Warfield originally planned to set the season in late 1885. Warfield told{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.afp.com/pt/node/3858972" target="_blank" rel="noopener noreferrer">AFP <ExternalLink className="inline" size={13} /></a>{" "}
                  that a conversation with historical consultant Erica Armstrong Dunbar persuaded them to move the story forward so they could include the unveiling.
                </p>
                <p>
                  The statue itself arrived in New York in June 1885, packed in 214 crates. Workers reassembled it on Bedloe’s Island before the public ceremony the following autumn. The{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.nps.gov/articles/liberty.htm" target="_blank" rel="noopener noreferrer">National Park Service <ExternalLink className="inline" size={13} /></a>{" "}
                  records both dates.
                </p>
              </section>

              <HistoricalDivider icon="diamond" />

              <section aria-labelledby="real-characters">
                <QuestionHeading id="real-characters">Which Characters in <em>The Gilded Age</em> Season 4 Were Real?</QuestionHeading>
                <ShortAnswer>The politicians, industrialists, editors and activists are often real; the central households are fictional or composite.</ShortAnswer>
                <p>
                  Season 4 places invented families inside a crowded historical world. That makes “based on” too blunt a label: some people retain their own names, some characters borrow selected details, and others are entirely fictional.
                </p>
                <div className="not-prose mt-6 overflow-x-auto rounded-sm border border-stone-200 bg-white/50">
                  <table className="w-full min-w-[660px] border-collapse text-left text-sm text-navy">
                    <thead className="bg-navy text-white">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Character</th>
                        <th className="px-4 py-3 font-semibold">Verdict</th>
                        <th className="px-4 py-3 font-semibold">Historical basis</th>
                      </tr>
                    </thead>
                    <tbody>
                      {characterRows.map(([name, verdict, note]) => (
                        <tr key={name} className="border-t border-stone-200 align-top">
                          <td className="px-4 py-3 font-semibold">{name}</td>
                          <td className="px-4 py-3 text-accent-brown">{verdict}</td>
                          <td className="px-4 py-3 leading-relaxed text-navy/80">{note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  HBO’s own description calls the show a drama created by Julian Fellowes, while its historical consultant explains that its fictional stories are designed to open onto real questions of wealth, race and gender. See the{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://press.wbd.com/us/media-release/hbo-releases-official-trailer-season-four-original-drama-series-gilded-age-debuting?language_content_entity=en" target="_blank" rel="noopener noreferrer">official Season 4 notes <ExternalLink className="inline" size={13} /></a>
                  {" "}and the{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.smithsonianmag.com/history/the-true-history-behind-hbos-the-gilded-age-180979415/" target="_blank" rel="noopener noreferrer">Smithsonian’s interview with historian Erica Armstrong Dunbar <ExternalLink className="inline" size={13} /></a>.
                </p>
                <BooksCard placement="intro" />
              </section>

              <HistoricalDivider />

              <section aria-labelledby="finale-history">
                <QuestionHeading id="finale-history">Was <em>The Gilded Age</em> Season 4 Finale Historically Accurate?</QuestionHeading>
                <ShortAnswer>The Statue of Liberty dedication, President Cleveland and the ticker-tape parade were real. Peggy’s speech, the Russell–Rockefeller showdown and the characters’ part in the ceremony were invented.</ShortAnswer>
                <p>
                  “Break the Glass” finally fixes the season to a precise historical day: 28 October 1886, when President Grover Cleveland formally accepted <em>Liberty Enlightening the World</em> from France. New York held what the National Park Service describes as its first ticker-tape parade, more than a million people joined the celebrations, and a water parade of roughly 300 vessels passed Bedloe’s Island.
                </p>
                <p>
                  The real ceremony was less photogenic than HBO’s version. Fog and rain reduced visibility to less than a quarter-mile, planned fireworks were postponed, and Bartholdi released the French flag covering the statue’s face too early. The island ceremony was attended by approximately 2,000–2,500 men. The{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.nps.gov/stli/learn/historyculture/liberty-island-a-chronology.htm" target="_blank" rel="noopener noreferrer">National Park Service chronology records the day’s parade, weather and restricted attendance <ExternalLink className="inline" size={13} /></a>.
                </p>
              </section>

              <HistoricalDivider icon="diamond" />

              <section aria-labelledby="russells-vanderbilts">
                <QuestionHeading id="russells-vanderbilts">Are the Russells Based on the Vanderbilts—and Why Isn’t Their Name Vanderbilt?</QuestionHeading>
                <ShortAnswer>Partly—the Russells are composites rather than portraits. Bertha echoes Alva Vanderbilt, Gladys recalls Consuelo Vanderbilt, and George draws heavily on railroad financier Jay Gould.</ShortAnswer>
                <p>
                  Like Alva Vanderbilt, Bertha is an ambitious “new money” hostess who uses architecture, spectacle and marriage to force entry into elite society. Gladys’s marriage to a British duke most clearly recalls Alva’s daughter Consuelo, who married the 9th Duke of Marlborough in 1895—an echo the series moves roughly a decade earlier while changing the people, motives and outcome.
                </p>
                <p>
                  George Russell, by contrast, draws much of his business persona from notorious railroad speculator{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.britannica.com/money/Jay-Gould" target="_blank" rel="noopener noreferrer">Jay Gould <ExternalLink className="inline" size={13} /></a>{" "}
                  (1836–1892), who battled Cornelius Vanderbilt for the Erie Railroad and built a sprawling western rail empire. Unlike Gould—who was widely reviled in the press—the show softens George into a fiercely devoted husband and father.
                </p>
                <p>
                  Why didn’t Julian Fellowes simply name the family Vanderbilt? Creating a fictional dynasty gave the writers room to combine stories from several Gilded Age fortunes, compress timelines across the 1880s and 1890s, and invent corporate or marital crises without contradicting documented Vanderbilt biographies.
                </p>
              </section>

              <HistoricalDivider />

              <section aria-labelledby="agnes-van-rhijn">
                <QuestionHeading id="agnes-van-rhijn">Was Agnes van Rhijn Based on a Real Person?</QuestionHeading>
                <ShortAnswer>No. Agnes van Rhijn, Ada Brook and Marian Brook are fictional characters invented to represent New York’s older Dutch-descended Knickerbocker elite.</ShortAnswer>
                <p>
                  Rather than portraying a single historical heiress, Agnes embodies the real “old money” families who traced their lineage to colonial New Amsterdam—circles linked to real clans such as the Livingstons, Schuylers and Astors—and who regarded newly minted industrial fortunes with suspicion. Placing a fictional Knickerbocker household directly across the street from the newly arrived Russells lets the show dramatize that real social divide alongside documented figures such as Caroline Astor. For the earlier 1870s chapter of that same Old New York world—when the Academy of Music still ruled society before the Metropolitan Opera opened in 1883—see{" "}
                  <Link href="/real-stories/the-age-of-innocence-true-story" className={SOURCE_LINK_CLASS}>
                    our historical guide to <em>The Age of Innocence</em>
                  </Link>.
                </p>
              </section>

              <HistoricalDivider icon="diamond" />

              <section aria-labelledby="presidential-dinner">
                <QuestionHeading id="presidential-dinner">Was the Presidential Dinner Real—and Did Cleveland Clash with Railroad Barons?</QuestionHeading>
                <ShortAnswer>Cleveland and his reform agenda were real; the struggle to control this particular dinner is the show’s invention.</ShortAnswer>
                <p>
                  Grover Cleveland entered the White House in March 1885 promising cleaner government. Daniel Manning really was his Treasury secretary, and William M. Evarts became a New York senator that year. But the dinner functions as a fictional arena in which Bertha and Agnes compete for social authority.
                </p>
                <p>
                  Cleveland’s administration did confront railroad power. He investigated western lands granted to railroad companies and later signed the Interstate Commerce Act. The law did not arrive in 1885: Congress passed it in 1887, making railroads the first federally regulated industry. The{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.archives.gov/milestone-documents/interstate-commerce-act" target="_blank" rel="noopener noreferrer">National Archives explains the act and its limits <ExternalLink className="inline" size={13} /></a>.
                </p>
              </section>

              <HistoricalDivider />

              <section aria-labelledby="hudson-river-bridge">
                <QuestionHeading id="hudson-river-bridge">Did the Russells Really Close the Hudson River Bridge to Defeat Rockefeller?</QuestionHeading>
                <ShortAnswer>No. Rockefeller, J. P. Morgan and Standard Oil were real, but the Russells, their bridge ownership and this business confrontation are fictional.</ShortAnswer>
                <p>
                  By the mid-1880s Rockefeller had built Standard Oil into a trust that coordinated dozens of companies and controlled most American oil refining. Railroad rates and access genuinely mattered to the oil trade, but there is no record of Bertha and George Russell forcing Rockefeller to negotiate by closing a bridge. Russell Industries did not exist.
                </p>
                <p>
                  The nearest historical echo occurred two decades earlier and much farther north. The original Hudson River railroad bridge opened at Albany in 1866. Cornelius Vanderbilt used control of connecting rail lines and access across the river during his 1867 struggle for the New York Central. The show transforms that kind of railroad leverage into an 1886 battle involving fictional bridge ownership, Morgan and Standard Oil; it should not be read as a reconstruction of one transaction.
                </p>
                <p>
                  An official history hosted by the Environmental Protection Agency traces the{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www3.epa.gov/region2/superfund/hudson/Resp_Summ_Files/rsbk3_03.pdf#page=70" target="_blank" rel="noopener noreferrer">Albany bridge, Vanderbilt’s 1867 takeover and the later railroad merger <ExternalLink className="inline" size={13} /></a>.
                </p>
              </section>

              <HistoricalDivider icon="diamond" />

              <section aria-labelledby="laudanum">
                <QuestionHeading id="laudanum">How Realistic Is George Russell’s Laudanum Addiction?</QuestionHeading>
                <ShortAnswer>Very plausible. Laudanum was an opium tincture widely prescribed for pain, and medically caused dependence was a recognized late-19th-century problem.</ShortAnswer>
                <p>
                  A doctor could credibly have given liquid opium after a serious injury. Laudanum and morphine were used for pain and many other complaints, often with far less control than modern patients expect. Addiction following treatment—sometimes called iatrogenic addiction—was common enough to attract medical debate by the 1870s and 1880s.
                </p>
                <p>
                  The precise speed and symptoms of George’s decline belong to the drama. The medical danger does not. A history published by the National Center for Biotechnology Information describes the widespread prescribing of opiates after the Civil War and the resulting dependence. Read the{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.ncbi.nlm.nih.gov/books/NBK64157/" target="_blank" rel="noopener noreferrer">history of opioid treatment and addiction <ExternalLink className="inline" size={13} /></a>.
                </p>
              </section>

              <HistoricalDivider />

              <section aria-labelledby="ladies-home-journal">
                <QuestionHeading id="ladies-home-journal">Did the <em>Ladies’ Home Journal</em> Expose Society Figures?</QuestionHeading>
                <ShortAnswer>The magazine and editor Louisa Knapp Curtis were real; its intervention in Agnes’s life is fictional.</ShortAnswer>
                <p>
                  Louisa Knapp Curtis first turned a women’s section in her husband’s newspaper into a popular supplement. The first independent issue appeared in December 1883, and circulation grew rapidly. Its early pages mixed household advice, fiction, fashion and material directed at women readers.
                </p>
                <p>
                  Season 4 uses the young magazine to show a genuine shift: mass-circulation publishing could turn private social authority into public entertainment. The specific interview and scandal surrounding Agnes were written for the series. A retrospective published in the Journal itself records its{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://upload.wikimedia.org/wikipedia/commons/9/92/Ladies%27_Home_Journal_Vol.10_No.12_%28November%2C_1893%29.pdf#page=15" target="_blank" rel="noopener noreferrer">December 1883 launch and early growth <ExternalLink className="inline" size={13} /></a>.
                </p>
              </section>

              <HistoricalDivider icon="diamond" />

              <section aria-labelledby="webster-hall">
                <QuestionHeading id="webster-hall">Were Webster Hall and Its Scandalous Dances Real?</QuestionHeading>
                <ShortAnswer>Yes. Webster Hall dates to 1886, the same year as Season 4. The wedding afterparty in the premiere is fictional.</ShortAnswer>
                <p>
                  Architect Charles Rentz Jr. built Webster Hall at 125 East 11th Street as a rental hall and social center. It hosted dances, meetings and political gatherings and later acquired a reputation for radical and bohemian life. Partner dances also gave young people a socially controversial degree of physical contact.
                </p>
                <p>
                  Newport Mansions’ official episode guide identifies the building and notes its 1886 construction. That makes it a useful example of the show’s method: a real place used to evoke an era, even when the onscreen calendar cannot always be read day by day. Read the{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.newportmansions.org/gilded-age/episode-deep-dive/season-4-episode-1-ring-the-bells/" target="_blank" rel="noopener noreferrer">Episode 1 historical deep dive <ExternalLink className="inline" size={13} /></a>.
                </p>
              </section>

              <HistoricalDivider />

              <section aria-labelledby="peggy-speech">
                <QuestionHeading id="peggy-speech">Did Peggy Scott Really Speak at the Statue of Liberty Dedication?</QuestionHeading>
                <ShortAnswer>No. Peggy is fictional, Frederick Douglass was abroad and no comparable Black woman addressed the official ceremony—but her criticism of American liberty has strong historical foundations.</ShortAnswer>
                <p>
                  The invitation from Frederick Douglass and Peggy’s speech were created for the series. Douglass had sailed for Europe with his wife Helen in September 1886 and was abroad on the dedication day. The official speakers included Ferdinand de Lesseps, Senator William M. Evarts, President Cleveland and Chauncey Depew—not Peggy or Douglass. The{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.nps.gov/frdo/learn/kidsyouth/chronology.htm" target="_blank" rel="noopener noreferrer">National Park Service chronology dates Douglass’s trip from September 1886 to August 1887 <ExternalLink className="inline" size={13} /></a>.
                </p>
                <p>
                  The argument Peggy voices is nevertheless rooted in contemporary Black journalism. On 27 November 1886, the Black-owned <em>Cleveland Gazette</em> attacked the contradiction between a monument to liberty and racial terror in the South. The Library of Congress identifies the Gazette as a civil-rights newspaper founded in 1883; Smithsonian reconstructs its response to the statue from the surviving issue. Read the{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.smithsonianmag.com/history/americans-who-saw-lady-liberty-false-idol-broken-promises-180972285/" target="_blank" rel="noopener noreferrer">history of the Gazette editorial <ExternalLink className="inline" size={13} /></a>
                  {" "}and the{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.loc.gov/item/sn83035386/" target="_blank" rel="noopener noreferrer">Library of Congress newspaper record <ExternalLink className="inline" size={13} /></a>.
                </p>
                <p>
                  Season 4’s wider Black historical world is similarly mixed. Frances Ellen Watkins Harper, Frederick Douglass and editor T. Thomas Fortune were real; Peggy and the Scott and Kirkland families are fictional pathways into documented networks of Black education, journalism, professional life and activism.
                </p>
                <p>
                  Women were also largely excluded from the island ceremony. Members of the New York State Woman Suffrage Association who could not obtain tickets chartered a boat and protested from the water—another real challenge to the dedication’s language of universal freedom.
                </p>
              </section>

              <HistoricalDivider icon="diamond" />

              <section aria-labelledby="social-rules">
                <QuestionHeading id="social-rules">How Accurate Are the Courtship, Childbirth and Social Conventions?</QuestionHeading>
                <ShortAnswer>The restrictions are historically grounded, but the series compresses a varied society into clear dramatic rules.</ShortAnswer>
                <p>
                  An unmarried society woman risked severe reputational consequences for sex or pregnancy, while men generally retained far more freedom. Marriage also affected property, residence and social identity, though state law, family wealth and individual settlements meant women’s legal positions were not identical.
                </p>
                <p>
                  Childbirth remained dangerous, and physicians had limited tools for controlling infection, bleeding and pain. At the same time, the era was not governed by one universal etiquette manual: race, class, religion, location and family power changed what conduct was possible and how it was punished.
                </p>
              </section>

              <HistoricalDivider />

              <section aria-labelledby="changes">
                <QuestionHeading id="changes">What Does Season 4 Change, Compress or Invent?</QuestionHeading>
                <ShortAnswer>It inserts fictional families into real history, moves events closer together and lets invented characters participate in genuine institutions.</ShortAnswer>
                <ul>
                  <li><strong>The central conflict:</strong> Russell Industries, the presidential dinner rivalry and the van Rhijn household drama are fictional.</li>
                  <li><strong>The calendar:</strong> Carrie Astor married in November 1884, while the finale reaches the Statue of Liberty dedication in October 1886. Season 4 draws events from a wider historical window.</li>
                  <li><strong>Jack’s mixer:</strong> Rufus M. Eastman filed a real patent for a motor-driven mixer in March 1885 and received it on 17 November. Jack is not Eastman, and his design is not a literal patent reenactment.</li>
                  <li><strong>Peggy’s speech:</strong> she is a fictional route into real Black newspapers, schools, reform movements and public debates; she did not address the 1886 dedication.</li>
                  <li><strong>The bridge:</strong> the Russell–Morgan plan to halt Rockefeller’s exports is fictional, though railroad control really could decide industrial conflicts.</li>
                </ul>
                <p>
                  Eastman’s surviving specification describes a “mixer for creams, eggs, and liquors” that could use several kinds of motor. Compare it with the{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://patentimages.storage.googleapis.com/53/a5/9a/75546a7cafd6b2/US330829.pdf" target="_blank" rel="noopener noreferrer">original 1885 patent <ExternalLink className="inline" size={13} /></a>.
                </p>
              </section>

              <HistoricalDivider icon="diamond" />

              <section aria-labelledby="what-happened-next">
                <QuestionHeading id="what-happened-next">What Happened Next in the Real Gilded Age?</QuestionHeading>
                <ShortAnswer>Federal regulation grew, Cleveland returned to the White House, Vanderbilt family drama intensified and the backlash against great trusts gathered force.</ShortAnswer>
                <p>
                  Cleveland signed the Interstate Commerce Act in February 1887, creating the first federal regulatory commission for a private industry. He lost the 1888 election despite winning the popular vote, then returned to the White House in 1893, becoming the first U.S. president to serve non-consecutive terms.
                </p>
                <p>
                  The Sherman Antitrust Act followed in 1890, but it did not immediately dismantle the great trusts. Standard Oil continued expanding and was not broken up until 1911. The fictional George Russell therefore stands at the beginning of a long political struggle over railroad and corporate power, not at its conclusion.
                </p>
                <p>
                  In the Vanderbilt family, Alva divorced William Kissam Vanderbilt in 1895 and compelled their daughter Consuelo to marry the Duke of Marlborough that same year. Those events illuminate Bertha and Gladys, but they do not predict the Russells’ future: the HBO family has already departed substantially from its historical inspirations.
                </p>
                <p>
                  Those later events can illuminate the show’s inspirations, but they do not reveal future scripts. The fictional Russells, Scotts and van Rhijns have no historical destinies waiting to be uncovered.
                </p>
              </section>
            </div>

            <div className="mt-14 md:mt-16">
              <BooksCard placement="end" />
            </div>

            <section className="mt-16 border-t border-stone-200 pt-8" aria-labelledby="sources-heading">
              <h2 id="sources-heading" className="mb-4 font-serif text-2xl font-semibold text-navy">Sources and further reading</h2>
              <ul className="not-prose mt-5 grid gap-3 text-sm">
                <li><a className={SOURCE_LINK_CLASS} href="https://press.wbd.com/us/media-release/hbo-releases-official-trailer-season-four-original-drama-series-gilded-age-debuting?language_content_entity=en" target="_blank" rel="noopener noreferrer">HBO: Season 4 press notes <ExternalLink className="inline" size={13} /></a></li>
                <li><a className={SOURCE_LINK_CLASS} href="https://www.newportmansions.org/gilded-age/episode-deep-dive/" target="_blank" rel="noopener noreferrer">Newport Mansions: Season 4 episode history <ExternalLink className="inline" size={13} /></a></li>
                <li><a className={SOURCE_LINK_CLASS} href="https://www.nps.gov/stli/learn/historyculture/liberty-island-a-chronology.htm" target="_blank" rel="noopener noreferrer">National Park Service: Liberty Island chronology and 1886 dedication <ExternalLink className="inline" size={13} /></a></li>
                <li><a className={SOURCE_LINK_CLASS} href="https://www.nps.gov/frdo/learn/kidsyouth/chronology.htm" target="_blank" rel="noopener noreferrer">National Park Service: Frederick Douglass chronology <ExternalLink className="inline" size={13} /></a></li>
                <li><a className={SOURCE_LINK_CLASS} href="https://www.smithsonianmag.com/history/the-true-history-behind-hbos-the-gilded-age-180979415/" target="_blank" rel="noopener noreferrer">Smithsonian: The True History Behind <em>The Gilded Age</em> <ExternalLink className="inline" size={13} /></a></li>
                <li><a className={SOURCE_LINK_CLASS} href="https://www.smithsonianmag.com/history/americans-who-saw-lady-liberty-false-idol-broken-promises-180972285/" target="_blank" rel="noopener noreferrer">Smithsonian: Black and suffragist responses to the Statue of Liberty <ExternalLink className="inline" size={13} /></a></li>
                <li><a className={SOURCE_LINK_CLASS} href="https://www.britannica.com/money/Jay-Gould" target="_blank" rel="noopener noreferrer">Encyclopaedia Britannica: Jay Gould <ExternalLink className="inline" size={13} /></a></li>
                <li><a className={SOURCE_LINK_CLASS} href="https://www.archives.gov/milestone-documents/interstate-commerce-act" target="_blank" rel="noopener noreferrer">National Archives: Interstate Commerce Act <ExternalLink className="inline" size={13} /></a></li>
                <li><a className={SOURCE_LINK_CLASS} href="https://www.ncbi.nlm.nih.gov/books/NBK64157/" target="_blank" rel="noopener noreferrer">NCBI Bookshelf: history of opioid addiction treatment <ExternalLink className="inline" size={13} /></a></li>
                <li><a className={SOURCE_LINK_CLASS} href="https://patentimages.storage.googleapis.com/53/a5/9a/75546a7cafd6b2/US330829.pdf" target="_blank" rel="noopener noreferrer">U.S. Patent No. 330,829: Rufus M. Eastman’s mixer <ExternalLink className="inline" size={13} /></a></li>
              </ul>
            </section>

            <footer className="mt-16 border-t border-stone-200 pt-8 text-center md:mt-20 md:pt-10 md:text-left">
              <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-stone-400">Continue Exploring the Real Stories</h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
                <Link href="/real-stories/the-age-of-innocence-true-story" className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start">
                  <span className="block font-bold text-navy group-hover:text-accent-green">The Age of Innocence: Real History</span>
                  <span className="text-xs text-stone-500">1870s Old New York, divorce law and the Academy of Music.</span>
                </Link>
                <Link href="/real-stories/the-education-of-jane-cumming" className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start">
                  <span className="block font-bold text-navy group-hover:text-accent-green">The Education of Jane Cumming</span>
                  <span className="text-xs text-stone-500">The 1810 court case and real lives behind the film.</span>
                </Link>
                <Link href="/the-mosquito-bowl-true-story" className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start">
                  <span className="block font-bold text-navy group-hover:text-accent-green">The Mosquito Bowl: True Story</span>
                  <span className="text-xs text-stone-500">The real Marines, Guadalcanal game and Okinawa.</span>
                </Link>
              </div>
            </footer>
          </article>
        </main>
      </div>
    </div>
  );
}
