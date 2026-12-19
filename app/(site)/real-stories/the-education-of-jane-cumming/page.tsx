"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink, List, Scale } from "lucide-react";
import BooksCard from "@/components/jane-cumming/BooksCard";

const SOURCE_LINK_CLASS =
  "font-semibold text-accent-brown underline decoration-accent-brown/30 underline-offset-4 hover:text-navy";

function QuestionHeading({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <h2 id={id} className="scroll-mt-20 mb-4 font-serif text-[1.75rem] font-semibold leading-tight text-accent-brown md:text-[1.95rem]">
      {children}
    </h2>
  );
}

function ShortAnswer({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 rounded-sm border-l-4 border-accent-green/30 bg-white/50 p-6">
      <p className="m-0 font-bold text-navy">
        The Short Answer: {children}
      </p>
    </div>
  );
}

function HistoricalDivider({ icon = "nib" }: { icon?: "nib" | "flourish" | "ink" }) {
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
      {icon === "ink" && (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 20H19V14C19 14 19 10 16 8V5H8V8C5 10 5 14 5 14V20Z" />
          <path d="M12 15L15 3M8 20L5 22M16 20L19 22" />
        </svg>
      )}
      <div className="ml-4 hidden h-px w-12 bg-current opacity-50 md:block" />
    </div>
  );
}

const SECTIONS = [
  { id: "true-story", title: "True Story?" },
  { id: "after-film", title: "What Happened Next?" },
  { id: "court-case", title: "The Court Case" },
  { id: "jane-pirie", title: "Jane Pirie's Later Life" },
  { id: "marianne-woods", title: "Marianne Woods" },
  { id: "jane-cumming", title: "Jane Cumming" },
  { id: "testimony", title: "Race & Testimony" },
  { id: "lovers", title: "Were They Lovers?" },
  { id: "childrens-hour", title: "The Children's Hour" },
];

export default function JaneCummingTrueStoryPage() {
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
              <Link href="/sisi/the-empress-fact-vs-fiction" className="group flex items-center gap-2 text-xs font-bold text-navy transition-colors hover:text-accent-green">
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                The Empress: Fact vs. Fiction
              </Link>
              <Link href="/the-mosquito-bowl-true-story" className="group flex items-center gap-2 text-xs font-bold text-navy transition-colors hover:text-accent-green">
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                The Mosquito Bowl: True Story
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
                    <span>Historical Guide • Archive Case Study</span>
                  </div>
                <h1 className="mb-6 font-serif text-4xl font-bold text-navy md:text-5xl">
                  <em>The Education of Jane Cumming</em>
                  <span className="mt-2 block text-3xl font-normal md:text-4xl">
                    True Story: What Happened Next?
                  </span>
                </h1>
                  <p className="font-serif text-xl italic text-navy/80">
                    The decade-long court fight, the lives Jane Pirie, Marianne Woods and Jane Cumming led afterward, and the assumptions behind the testimony.
                  </p>
                  <div className="mt-5 border-l-2 border-accent-brown bg-stone-100/90 p-4 text-sm text-navy/85 not-italic">
                    <span className="font-bold text-navy">Why is this on The Venetia Project?</span>{" "}
                    Like the letters and lives examined elsewhere on this site, the Drumsheugh case asks what happens when private relationships are reconstructed from incomplete, adversarial records. The film opens in UK and Irish cinemas on 22 January 2027; a scene-by-scene comparison will follow only after release.
                  </div>
                  <p className="mt-5 text-sm text-stone-600">Published and fact-checked 19 December 2026.</p>
                </div>
                <figure className="not-prose w-full border-4 border-[#FDFBF7] shadow-md md:w-[150px] md:shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://www.velato.app/shelves/the-education-of-jane-cumming/scotch-verdict.jpg"
                    alt="Cover of Scotch Verdict by Lillian Faderman"
                    width="300"
                    height="450"
                    className="block h-auto w-full rounded-sm"
                  />
                  <figcaption className="mt-2 text-sm italic text-stone-500">The book behind the film.</figcaption>
                </figure>
              </div>
            </header>

            <div className="space-y-12">
            <section aria-labelledby="true-story">
              <QuestionHeading id="true-story">Is <em>The Education of Jane Cumming</em> Based on a True Story?</QuestionHeading>
              <ShortAnswer>Yes. Jane Cumming, Jane Pirie, Marianne Woods, their Edinburgh school and the defamation case were real.</ShortAnswer>
              <p>
                Pirie and Woods opened a boarding school at Drumsheugh in 1809. In 1810, their pupil Jane Cumming told her grandmother, Dame Helen Cumming Gordon, that the teachers had a sexual relationship. The grandmother warned other families, every pupil was withdrawn, and the school collapsed within days.
              </p>
              <p>
                The teachers denied the allegation and sued Cumming Gordon in Scotland&apos;s Court of Session. The resulting records run to hundreds of pages and preserve testimony about education, class, sexuality, race and Britain&apos;s relationship with India. The film premiered at the 2026 Berlinale and is inspired by Lillian Faderman&apos;s nonfiction account, <em>Scotch Verdict</em>. See the official summaries from the{" "}
                <a className={SOURCE_LINK_CLASS} href="https://www.berlinale.de/en/2026/programme/202601323.html" target="_blank" rel="noopener noreferrer">Berlinale <ExternalLink className="inline" size={13} /></a>
                {" "}and the{" "}
                <a className={SOURCE_LINK_CLASS} href="https://onlinelibrary.wiley.com/doi/full/10.1111/jols.12396" target="_blank" rel="noopener noreferrer">Journal of Law and Society <ExternalLink className="inline" size={13} /></a>.
              </p>
              <BooksCard placement="intro" />
            </section>

            <HistoricalDivider icon="ink" />

            <section aria-labelledby="after-film">
              <QuestionHeading id="after-film">What Happened After the Events Shown in the Film?</QuestionHeading>
              <ShortAnswer>The accusation became a legal fight lasting almost a decade. The teachers ultimately won, but neither recovered the life the school had promised.</ShortAnswer>
              <p>
                Early reviews explain that the film concentrates on the relationships inside the school and largely leaves the litigation to closing intertitles. Historically, Pirie and Woods brought their case in 1811. They first lost by four judges to three, then won by the same margin on review in 1812. Cumming Gordon appealed, delaying payment until the appeal was finally refused and damages were settled years later.
              </p>
              <p>
                The case did not restore the school or the teachers&apos; reputations. Legal fees consumed most of the award, and Pirie and Woods went separate ways. The National Library of Scotland provides a concise account of the{" "}
                <a className={SOURCE_LINK_CLASS} href="https://blog.nls.uk/variations-on-a-theme-the-court-case-of-marianne-woods-and-jane-pirie/" target="_blank" rel="noopener noreferrer">case and its aftermath <ExternalLink className="inline" size={13} /></a>.
              </p>
            </section>

            <HistoricalDivider icon="nib" />

            <section aria-labelledby="court-case">
              <QuestionHeading id="court-case">Did Jane Pirie and Marianne Woods Win Their Court Case?</QuestionHeading>
              <ShortAnswer>Ultimately, yes—but only after conflicting judgments, a prolonged appeal and years of financial damage.</ShortAnswer>
              <p>
                The first decision in 1811 went against the teachers by a single vote. A review in 1812 reversed that result, again four judges to three, and held Cumming Gordon liable. Her appeal to the House of Lords was eventually refused. The parties then negotiated damages, but the expenses of the long case left Pirie and Woods with only a fraction of what they had sought.
              </p>
              <p>
                Winning the defamation action did not conclusively establish what occurred in private. It resolved Cumming Gordon&apos;s legal liability under the arguments and evidence presented. A facsimile of the surviving case papers is catalogued by{" "}
                <a className={SOURCE_LINK_CLASS} href="https://openlibrary.org/works/OL7088855W/Miss_Marianne_Woods_and_Miss_Jane_Pirie_against_Dame_Helen_Cumming_Gordon" target="_blank" rel="noopener noreferrer">Open Library <ExternalLink className="inline" size={13} /></a>.
              </p>
            </section>

            <HistoricalDivider icon="flourish" />

            <section aria-labelledby="jane-pirie">
              <QuestionHeading id="jane-pirie">What Happened to Jane Pirie?</QuestionHeading>
              <ShortAnswer>She remained in Scotland, struggled financially and never rebuilt the teaching career destroyed by the scandal.</ShortAnswer>
              <p>
                Pirie stayed in Edinburgh while the case continued. She gave occasional lessons but described herself after the appeal as ruined and unable to use her talents. She later fought an unsuccessful property case involving the family flats at Gladstone&apos;s Land. After largely disappearing from the record, she died at her sister&apos;s home in Glasgow in 1833, aged 54.
              </p>
              <p>
                Later accounts suggest she may have suffered a nervous breakdown, but the surviving evidence is incomplete and that diagnosis cannot be stated with certainty. The National Trust for Scotland traces her later years through the{" "}
                <a className={SOURCE_LINK_CLASS} href="https://www.nts.org.uk/stories/jane-pirie-a-woman-ahead-of-her-time" target="_blank" rel="noopener noreferrer">property records and her will <ExternalLink className="inline" size={13} /></a>.
              </p>
            </section>

            <HistoricalDivider icon="ink" />

            <section aria-labelledby="marianne-woods">
              <QuestionHeading id="marianne-woods">What Happened to Marianne Woods?</QuestionHeading>
              <ShortAnswer>She left Edinburgh for London and found part-time teaching work, but she and Pirie did not rebuild their school together.</ShortAnswer>
              <p>
                Woods had more success finding employment than Pirie. She moved to London and returned to teaching, though not to the independent school the two women had created in Edinburgh. The surviving record shows their shared project ending with the scandal: after the litigation, they lived separately.
              </p>
              <p>
                The historical record is much clearer about Woods&apos;s employment than about her private feelings or the later state of her relationship with Pirie. Claims about a dramatic personal break should therefore be treated cautiously.
              </p>
            </section>

            <HistoricalDivider icon="nib" />

            <section aria-labelledby="jane-cumming">
              <QuestionHeading id="jane-cumming">What Happened to Jane Cumming?</QuestionHeading>
              <ShortAnswer>She married schoolmaster William Tulloch in 1818 and later lived as a minister&apos;s wife; her life did not end with the trial.</ShortAnswer>
              <p>
                Jane made no further appearances in the proceedings after giving evidence. In 1818, her grandmother arranged her marriage to William Tulloch, a schoolmaster who later became a minister. That later life matters because adaptations have often reduced Jane to the accusation while overlooking her mixed Scottish and Indian identity and her adulthood beyond the case.
              </p>
              <p>
                Historian Frances B. Singh reconstructs this neglected period in <em>Scandal and Survival in Nineteenth-Century Scotland</em>; its publisher provides an introduction to{" "}
                <a className={SOURCE_LINK_CLASS} href="https://boydellandbrewer.com/blog/early-modern-and-modern-history/jane-cumming-the-ministers-wife/" target="_blank" rel="noopener noreferrer">Jane Cumming as the minister&apos;s wife <ExternalLink className="inline" size={13} /></a>.
              </p>
            </section>

            <HistoricalDivider icon="flourish" />

            <section aria-labelledby="testimony">
              <QuestionHeading id="testimony">Why Could Jane Cumming Testify—and How Did Race and Illegitimacy Shape the Case?</QuestionHeading>
              <ShortAnswer>Her illegitimacy made her legally distant enough from her grandmother to testify; racial and colonial assumptions were then used to question how she possessed sexual knowledge.</ShortAnswer>
              <p>
                The rules of evidence excluded the parties and their close family members as too interested in the outcome. One of Cumming Gordon&apos;s other granddaughters could not testify. Jane could: the judges treated her illegitimate birth as placing her outside the same formal family relationship, admitting her evidence <em>cum nota</em>—with an express warning about credibility.
              </p>
              <p>
                Her admission did not protect her from prejudice. Arguments and judicial reasoning repeatedly connected her childhood in India, her Indian mother and imagined colonial sexual knowledge. These assumptions helped respectable white Scottish society explain how a teenage girl could describe sex between women without accepting that her account was necessarily true.
              </p>
              <div className="not-prose mt-6 rounded-sm border border-stone-200 bg-stone-100/80 p-5">
                <div className="flex items-start gap-4">
                  <Scale className="mt-1 shrink-0 text-accent-brown" size={22} aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-navy/80">
                    This is not simply a story of one side weaponising race against the other. Modern legal scholarship shows that evidentiary rules, advocacy and judicial assumptions interacted throughout the case. Read Caroline Derry&apos;s{" "}
                    <a className={SOURCE_LINK_CLASS} href="https://onlinelibrary.wiley.com/doi/full/10.1111/jols.12396" target="_blank" rel="noopener noreferrer">open-access legal analysis <ExternalLink className="inline" size={13} /></a>.
                  </p>
                </div>
              </div>
            </section>

            <HistoricalDivider icon="ink" />

            <section aria-labelledby="lovers">
              <QuestionHeading id="lovers">Were Jane Pirie and Marianne Woods Really Lovers?</QuestionHeading>
              <ShortAnswer>We cannot know. Their intimate friendship is documented; whether it was sexual remains unresolved.</ShortAnswer>
              <p>
                The two women planned a life and business together, and Pirie&apos;s surviving letters and gifts show intense attachment. But the court record was produced for adversarial litigation, not as an objective transcript of private life. The final judgment does not allow us to declare either that the accusation was true or that every part was invented.
              </p>
              <p>
                The film offers an interpretation. History offers incomplete evidence shaped by the language, law and prejudice of its time. Keeping those two things distinct is essential.
              </p>
            </section>

            <HistoricalDivider icon="nib" />

            <section aria-labelledby="childrens-hour">
              <QuestionHeading id="childrens-hour">How Did the Case Inspire <em>The Children&apos;s Hour</em>?</QuestionHeading>
              <ShortAnswer>A 1930 retelling of the case inspired Lillian Hellman&apos;s play, which transformed the people and outcome into a new tragedy.</ShortAnswer>
              <p>
                Scottish lawyer and writer William Roughead retold the case in <em>Bad Companions</em>. Lillian Hellman used that account as the foundation for her 1934 play <em>The Children&apos;s Hour</em>. William Wyler adapted the play twice: first as <em>These Three</em> in 1936, when censorship redirected the allegation into a heterosexual triangle, and again under the original title in 1961.
              </p>
              <p>
                Hellman moved the story to the United States, removed Jane Cumming&apos;s racial and colonial background, and changed the ending. <em>The Education of Jane Cumming</em> returns the mixed-race pupil and the Scottish setting to the centre of the narrative.
              </p>
            </section>
          </div>

          <div className="mt-14 md:mt-16">
            <BooksCard placement="end" />
          </div>

          <section className="mt-16 border-t border-stone-200 pt-8" aria-labelledby="sources-heading">
            <h2 id="sources-heading" className="mb-4 font-serif text-2xl font-semibold text-navy">Sources and further reading</h2>
            <ul className="not-prose mt-5 grid gap-3 text-sm">
              <li><a className={SOURCE_LINK_CLASS} href="https://onlinelibrary.wiley.com/doi/full/10.1111/jols.12396" target="_blank" rel="noopener noreferrer">Journal of Law and Society: Woods and Pirie v. Cumming Gordon <ExternalLink className="inline" size={13} /></a></li>
              <li><a className={SOURCE_LINK_CLASS} href="https://blog.nls.uk/variations-on-a-theme-the-court-case-of-marianne-woods-and-jane-pirie/" target="_blank" rel="noopener noreferrer">National Library of Scotland: Variations on a Theme <ExternalLink className="inline" size={13} /></a></li>
              <li><a className={SOURCE_LINK_CLASS} href="https://www.nts.org.uk/stories/jane-pirie-a-woman-ahead-of-her-time" target="_blank" rel="noopener noreferrer">National Trust for Scotland: Jane Pirie&apos;s later life <ExternalLink className="inline" size={13} /></a></li>
              <li><a className={SOURCE_LINK_CLASS} href="https://openlibrary.org/works/OL7088855W/Miss_Marianne_Woods_and_Miss_Jane_Pirie_against_Dame_Helen_Cumming_Gordon" target="_blank" rel="noopener noreferrer">Facsimile edition of the case papers <ExternalLink className="inline" size={13} /></a></li>
              <li><a className={SOURCE_LINK_CLASS} href="https://www.berlinale.de/en/2026/programme/202601323.html" target="_blank" rel="noopener noreferrer">Berlinale: official film programme <ExternalLink className="inline" size={13} /></a></li>
            </ul>
          </section>

          <footer className="mt-16 border-t border-stone-200 pt-8 text-center md:mt-20 md:pt-10 md:text-left">
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-stone-400">Continue Exploring the Fact vs. Fiction Guides</h3>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
              <Link href="/sisi/the-empress-fact-vs-fiction" className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start">
                <span className="block font-bold text-navy group-hover:text-accent-green">The Empress: Fact vs. Fiction</span>
                <span className="text-xs text-stone-500">Netflix&apos;s series checked against the surviving Habsburg record.</span>
              </Link>
              <Link href="/the-mosquito-bowl-true-story" className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start">
                <span className="block font-bold text-navy group-hover:text-accent-green">The Mosquito Bowl: True Story</span>
                <span className="text-xs text-stone-500">The real Marines, Guadalcanal game and Battle of Okinawa.</span>
              </Link>
              <Link href="/real-stories/the-gilded-age-season-4-fact-vs-fiction" className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start">
                <span className="block font-bold text-navy group-hover:text-accent-green">The Gilded Age: Fact vs. Fiction</span>
                <span className="text-xs text-stone-500">The real people and history behind Season 4.</span>
              </Link>
            </div>
          </footer>
        </article>
      </main>
      </div>
    </div>
  );
}
