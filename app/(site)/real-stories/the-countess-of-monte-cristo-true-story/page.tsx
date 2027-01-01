"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, BookOpen, ChevronDown, ExternalLink, List, Scale } from "lucide-react";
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
  { id: "edmond-dantes", title: "Does Edmond Die?" },
  { id: "series-vs-book", title: "Netflix vs. Dumas’s Novel" },
  { id: "the-treasure", title: "The Real “Treasure”" },
  { id: "mercedes-book", title: "Mercédès in the Book" },
  { id: "pierre-picaud", title: "François / Pierre Picaud" },
  { id: "chateau-dif-1815", title: "Château d’If & 1815" },
  { id: "ending-explained", title: "Ending Explained (Spoilers)" },
];

const MOBILE_JUMP_ITEMS = [
  { id: "true-story", label: "True Story" },
  { id: "edmond-dantes", label: "Edmond Dantès" },
  { id: "series-vs-book", label: "Series vs. Book" },
  { id: "the-treasure", label: "The Treasure" },
  { id: "mercedes-book", label: "Mercédès" },
  { id: "pierre-picaud", label: "Picaud" },
  { id: "chateau-dif-1815", label: "Château d’If" },
  { id: "ending-explained", label: "Ending (Spoilers)" },
];

const COMPARISON_ROWS = [
  {
    element: "Protagonist & Avenger",
    cast: "Audrey Fleurot (Mercédès Herrera)",
    novel: "Edmond Dantès escapes the Château d’If and returns to Paris as the Count of Monte Cristo.",
    series: "Mercédès Herrera is imprisoned after a failed rescue attempt and reinvents herself as the Countess of Monte Cristo.",
  },
  {
    element: "Edmond Dantès’s Fate",
    cast: "Waël Sersoub (Edmond Dantès)",
    novel: "Survives fourteen years in the Château d’If and drives the entire revenge plot.",
    series: "Framed for treason in 1815 and killed early during Mercédès’s failed rescue attempt, leaving her to carry the story.",
  },
  {
    element: "Abbé Faria",
    cast: "Denis Lavant (Abbé Faria)",
    novel: "Edmond’s scholarly fellow prisoner who educates him and reveals the Spada fortune on Montecristo.",
    series: "Becomes Mercédès’s mentor inside the Château d’If, giving her the clue that leads to Montecristo and Livorno.",
  },
  {
    element: "The Treasure",
    cast: "Episode 3 (“Bertuccio”)",
    novel: "Edmond discovers gold coins, ingots, diamonds and rubies—buying his title, influence and access.",
    series: "Mercédès finds theatrical props instead of gold; illusion, staging and bluff become her real weapon.",
  },
  {
    element: "The Conspirators",
    cast: "Thierry Godard (Morcerf), Éric Elmosnino (Danglars), Kad Merad (Villefort)",
    novel: "Fernand Mondego (Morcerf), Danglars and prosecutor Gérard de Villefort are systematically ruined by the Count.",
    series: "The same trio—alongside Héloïse de Villefort (Zabou Breitman)—become targets of Mercédès’s Parisian campaign.",
  },
  {
    element: "Allies in Exile",
    cast: "Simon Ehrlacher (Bertuccio), Fotinì Peluso (Haydée)",
    novel: "Bertuccio serves as Monte Cristo’s steward; Haydée is Ali Pasha’s daughter who exposes Morcerf’s betrayal.",
    series: "Smuggler Bertuccio becomes Mercédès’s closest partner and confidant; Haydée joins her network in building her cover.",
  },
];

export default function CountessOfMonteCristoTrueStoryPage() {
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
                href="/real-stories/the-education-of-jane-cumming"
                className="group flex items-center gap-2 text-xs font-bold text-navy transition-colors hover:text-accent-green"
              >
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                The Education of Jane Cumming
              </Link>
              <Link
                href="/real-stories/the-age-of-innocence-true-story"
                className="group flex items-center gap-2 text-xs font-bold text-navy transition-colors hover:text-accent-green"
              >
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                The Age of Innocence: Real History
              </Link>
              <Link
                href="/real-stories/the-gilded-age-season-4-fact-vs-fiction"
                className="group flex items-center gap-2 text-xs font-bold text-navy transition-colors hover:text-accent-green"
              >
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                The Gilded Age: Fact vs. Fiction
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
                    <span>Real Stories • Historical &amp; Literary Guide</span>
                  </div>
                  <h1 className="mb-6 font-serif text-4xl font-bold text-navy md:text-5xl">
                    <em>The Countess of Monte Cristo</em>{" "}
                    <span className="mt-2 block text-3xl font-normal md:text-4xl">
                      True Story, History &amp; Book Changes
                    </span>
                  </h1>
                  <p className="font-serif text-xl italic text-navy/80">
                    The real Château d&apos;If prison, the disputed legend of François/Pierre Picaud, 1815 France, and how Netflix&apos;s eight-part series reinvents Alexandre Dumas&apos;s classic.
                  </p>
                  <div className="mt-5 border-l-2 border-accent-brown bg-stone-100/90 p-4 text-sm text-navy/85 not-italic">
                    <span className="font-bold text-navy">Broadcast &amp; spoiler note:</span>{" "}
                    Co-produced by TF1 and Netflix and starring Audrey Fleurot, all eight episodes aired in France in November–December 2026 ahead of the 4 January 2027 Netflix release. Early sections cover the setup and Episode 3 treasure twist; full Episode 7–8 finale spoilers are kept exclusively in the collapsible final section.
                  </div>
                  <p className="mt-5 text-sm text-stone-600">Published and fact-checked 1 January 2027.</p>
                </div>
                <figure className="not-prose hidden border-4 border-[#FDFBF7] shadow-md md:block md:w-[195px] md:shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Chateau_d%27If.jpg/1280px-Chateau_d%27If.jpg"
                    alt="The Château d'If island fortress off the coast of Marseille"
                    width="1280"
                    height="644"
                    className="block h-auto w-full rounded-sm"
                  />
                  <figcaption className="mt-2 text-xs italic leading-relaxed text-stone-500">
                    The Château d&apos;If off Marseille. Photo:{" "}
                    <a
                      href="https://commons.wikimedia.org/wiki/File:Chateau_d%27If.jpg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-navy"
                    >
                      Padrecardu
                    </a>{" "}
                    (
                    <a
                      href="https://creativecommons.org/licenses/by-sa/3.0/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-navy"
                    >
                      CC BY-SA 3.0
                    </a>
                    ).
                  </figcaption>
                </figure>
              </div>
            </header>

            <MobileJumpNav
              items={MOBILE_JUMP_ITEMS}
              pageSlug="the-countess-of-monte-cristo-true-story"
            />

            <div className="space-y-12">
              <section aria-labelledby="true-story">
                <QuestionHeading id="true-story">
                  Is <em>The Countess of Monte Cristo</em> Based on a True Story?
                </QuestionHeading>
                <ShortAnswer>
                  No—there was no historical Countess of Monte Cristo, and Mercédès Herrera is a fictional character. Netflix&apos;s series is a bold reimagining of Alexandre Dumas&apos;s 1844 novel <em>The Count of Monte Cristo</em>, which blended real 1815 French history with an alleged police-archive revenge tale whose authorship historians still dispute.
                </ShortAnswer>
                <p>
                  Created by Gaïa Guasti and Djibril Glissant for TF1 and{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.netflix.com/tudum/articles/new-on-netflix" target="_blank" rel="noopener noreferrer">
                    Netflix <ExternalLink className="inline" size={13} />
                  </a>{" "}
                  (with{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://programmetv.ouest-france.fr/audiences/la-comtesse-de-monte-cristo-quel-bilan-daudience-pour-les-huit-episodes-de-la-serie-evenement-avec-audrey-fleurot-sur-tf1-234e02e6-f2dd-11f1-9da8-b471bf7a4477" target="_blank" rel="noopener noreferrer">
                    its eight-part French broadcast concluding on 7 December 2026 <ExternalLink className="inline" size={13} />
                  </a>
                  ), <em>The Countess of Monte Cristo</em> sits three layers away from strict history:
                </p>
                <div className="not-prose mt-5 grid gap-4 md:grid-cols-3">
                  <div className="rounded-sm border border-stone-200 bg-white/70 p-4">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-accent-green">
                      1. Real 1815 history
                    </p>
                    <p className="text-sm leading-relaxed text-navy/85">
                      Napoleon&apos;s 1815 escape from Elba, the Bourbon Restoration&apos;s political purges, the island prison of the Château d&apos;If and the real-life scholar Abbé José Custódio de Faria were documented history.
                    </p>
                  </div>
                  <div className="rounded-sm border border-stone-200 bg-white/70 p-4">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-accent-brown">
                      2. Dumas&apos;s 1844 novel
                    </p>
                    <p className="text-sm leading-relaxed text-navy/85">
                      Alexandre Dumas and collaborator Auguste Maquet invented Edmond Dantès and Mercédès, drawing inspiration from an 1838 police-memoir account of shoemaker François (often called Pierre) Picaud.
                    </p>
                  </div>
                  <div className="rounded-sm border border-stone-200 bg-white/70 p-4">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-stone-500">
                      3. Netflix&apos;s 2027 twist
                    </p>
                    <p className="text-sm leading-relaxed text-navy/85">
                      The TF1–Netflix series flips Dumas&apos;s premise completely: Edmond dies early, Mercédès is imprisoned in his place, and she reinvents herself through theatrical illusion rather than inherited gold.
                    </p>
                  </div>
                </div>
              </section>

              <HistoricalDivider icon="nib" />

              <section aria-labelledby="edmond-dantes">
                <QuestionHeading id="edmond-dantes">
                  Does Edmond Dantès Really Die in <em>The Countess of Monte Cristo</em>?
                </QuestionHeading>
                <ShortAnswer>
                  Yes. In a sharp break from Alexandre Dumas&apos;s novel, Edmond Dantès (played by Waël Sersoub) is killed early in the series during Mercédès&apos;s failed attempt to rescue him from the Château d&apos;If.
                </ShortAnswer>
                <p>
                  That early death is the structural pivot of the entire series. In Dumas&apos;s 1844 book—and in the widely seen 2024 French feature film <em>The Count of Monte Cristo</em> starring Pierre Niney, which is a separate production unrelated to this TF1–Netflix miniseries—Edmond survives fourteen years in the Château d&apos;If and becomes the Count himself. Here, as{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://tf1pro.com/programmes/episode/la-comtesse-de-monte-cristo-faria" target="_blank" rel="noopener noreferrer">
                    TF1&apos;s official episode notes confirm <ExternalLink className="inline" size={13} />
                  </a>
                  , Mercédès takes Edmond&apos;s place as the captive who meets Abbé Faria and emerges to confront the men who ruined their lives.
                </p>
              </section>

              <HistoricalDivider icon="flourish" />

              <section aria-labelledby="series-vs-book">
                <QuestionHeading id="series-vs-book">
                  How Does Netflix&apos;s <em>The Countess of Monte Cristo</em> Differ From Dumas&apos;s Novel?
                </QuestionHeading>
                <ShortAnswer>
                  The series keeps Dumas&apos;s 1815 Marseille starting point and core villains (Morcerf, Danglars and Villefort), but transfers the imprisonment, Abbé Faria&apos;s mentorship and the Parisian revenge plot to Mercédès—and replaces the Spada gold fortune with theatrical illusion.
                </ShortAnswer>
                <p>
                  Compare the eight-episode Audrey Fleurot series with{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.gutenberg.org/files/1184/1184-h/1184-h.htm" target="_blank" rel="noopener noreferrer">
                    Alexandre Dumas&apos;s original 1844 novel <ExternalLink className="inline" size={13} />
                  </a>{" "}
                  (without revealing the final two episodes):
                </p>

                <div className="not-prose mt-6 space-y-3 md:hidden">
                  {COMPARISON_ROWS.map((row) => (
                    <div key={row.element} className="rounded-sm border border-stone-200 bg-white/70 p-4 text-sm text-navy">
                      <p className="font-semibold text-navy">{row.element}</p>
                      <p className="mt-1 text-xs font-medium text-accent-brown">{row.cast}</p>
                      <p className="mt-2 text-xs font-bold uppercase tracking-wider text-stone-500">Dumas&apos;s 1844 novel</p>
                      <p className="mt-0.5 leading-relaxed text-navy/85">{row.novel}</p>
                      <p className="mt-2 text-xs font-bold uppercase tracking-wider text-accent-green">TF1 / Netflix series</p>
                      <p className="mt-0.5 leading-relaxed text-navy/85">{row.series}</p>
                    </div>
                  ))}
                </div>

                <div className="not-prose mt-6 hidden overflow-x-auto rounded-sm border border-stone-200 bg-white/60 md:block">
                  <table className="w-full min-w-[640px] border-collapse text-left text-sm text-navy">
                    <thead className="bg-navy text-white">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Story element &amp; cast</th>
                        <th className="px-4 py-3 font-semibold">Dumas&apos;s 1844 novel</th>
                        <th className="px-4 py-3 font-semibold">Netflix / TF1 series</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARISON_ROWS.map((row) => (
                        <tr key={row.element} className="border-t border-stone-200 align-top">
                          <td className="px-4 py-3">
                            <span className="block font-semibold text-navy">{row.element}</span>
                            <span className="mt-1 block text-xs text-accent-brown">{row.cast}</span>
                          </td>
                          <td className="px-4 py-3 leading-relaxed text-navy/80">{row.novel}</td>
                          <td className="px-4 py-3 leading-relaxed text-navy/85">{row.series}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <HistoricalDivider icon="diamond" />

              <section aria-labelledby="the-treasure">
                <QuestionHeading id="the-treasure">
                  What Was the Real Treasure in <em>The Countess of Monte Cristo</em>?
                </QuestionHeading>
                <ShortAnswer>
                  Unlike Edmond Dantès in Dumas&apos;s novel, Mercédès does not find a chest of gold and jewels on Monte Cristo. She discovers theatrical props—and learns that her real &ldquo;treasure&rdquo; is the art of illusion, staging and bluff.
                </ShortAnswer>
                <p>
                  In Chapter 24 (&ldquo;The Secret Cave&rdquo;) of the English edition of Dumas&apos;s novel, Edmond unearths the legendary Spada fortune of gold coins, bullion, diamonds, pearls and rubies, giving him virtually unlimited wealth to buy influence in Parisian society. In Episode 3 (&ldquo;Bertuccio&rdquo;) of the TF1–Netflix series, Mercédès follows Abbé Faria&apos;s directions to the island of Monte Cristo only to open a chest filled with <strong>stage props</strong>.
                </p>
                <p>
                  Following that trail to Faria&apos;s former theatre troupe in Livorno, Mercédès realizes that performance and misdirection can build an aristocratic identity without an actual fortune behind it. As{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://serieously.ouest-france.fr/la-comtesse-de-monte-cristo-tf1-pourquoi-le-tresor-de-mercedes-est-il-different-de-celui-du-livre-de-dumas/" target="_blank" rel="noopener noreferrer">
                    <em>Serieously / Ouest-France</em> reported from the TF1 press dossier <ExternalLink className="inline" size={13} />
                  </a>
                  , co-creator Gaïa Guasti explained that the writers were unconvinced by the idea that money solves every problem, while star and co-producer Audrey Fleurot noted that Edmond&apos;s near-limitless wealth made him feel like a &ldquo;superhero whose superpower is money.&rdquo; Stripping away the gold forces Mercédès to rely on intelligence, audacity and theatre—a motif that pays off directly in the finale.
                </p>
              </section>

              <HistoricalDivider icon="nib" />

              <section aria-labelledby="mercedes-book">
                <QuestionHeading id="mercedes-book">
                  Was Mercédès Real—and What Happened to Her in the Original Book?
                </QuestionHeading>
                <ShortAnswer>
                  Mercédès Herrera was entirely fictional. In Dumas&apos;s novel, she never goes to prison or seeks revenge—believing Edmond dead, she marries her cousin Fernand Mondego after eighteen months, raises their son Albert, and ends the book living quietly alone in Marseille.
                </ShortAnswer>
                <p>
                  In the 1844 novel, Mercédès is a young Catalan woman from the fishing village of Les Catalans near Marseille. After Edmond Dantès vanishes on their betrothal day, she mourns him for eighteen months before accepting Fernand&apos;s proposal—unaware at the time that Fernand had helped frame Edmond. When the Count of Monte Cristo arrives in Paris decades later, Mercédès is the first person to recognize his voice beneath the disguise.
                </p>
                <p>
                  After the Count exposes Fernand&apos;s wartime treachery and drives him to suicide, Mercédès refuses to keep a single franc of Fernand&apos;s tainted wealth. She retreats to the modest Marseille house where Edmond&apos;s father once lived, supported by a small dowry Edmond leaves behind for her. Reimagining her as the Countess keeps Dumas&apos;s architecture of betrayal while exploring how a nineteenth-century woman without inherited rank or legal power might wage a campaign of deception.
                </p>
              </section>

              <HistoricalDivider icon="flourish" />

              <section aria-labelledby="pierre-picaud">
                <QuestionHeading id="pierre-picaud">
                  Was Edmond Dantès Based on a Real Prisoner? François (Pierre) Picaud
                </QuestionHeading>
                <ShortAnswer>
                  Alexandre Dumas pointed to an 1838 police-memoir story about a shoemaker named François Picaud (widely circulated in English as Pierre Picaud)—but modern scholars note serious doubts about its authorship and how much of the published tale actually happened.
                </ShortAnswer>
                <p>
                  The celebrated &ldquo;true story&rdquo; behind <em>The Count of Monte Cristo</em> appeared in <em>Mémoires tirés des Archives de la Police de Paris</em> (1838), published posthumously under the name of former Paris police archivist Jacques Peuchet. In that published text, a shoemaker from Nîmes named <strong>François Picaud</strong>—often referred to in later retellings and English summaries as{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://en.wikipedia.org/wiki/Pierre_Picaud" target="_blank" rel="noopener noreferrer">
                    Pierre Picaud <ExternalLink className="inline" size={13} />
                  </a>
                  —is engaged to a wealthy woman in 1807 when jealous acquaintances falsely denounce him as an English spy.
                </p>
                <p>
                  According to the 1838 account, Picaud spent seven years imprisoned in the Alpine fortress of Fenestrelle, befriended a dying Italian cleric named Father Torri who left him a hidden fortune in Milan, and returned in disguise to destroy his betrayers through arson, poison, framing and murder before being killed himself by a fourth conspirator.
                </p>
                <div className="not-prose mt-6 rounded-sm border border-stone-200 bg-stone-100/80 p-5">
                  <div className="flex items-start gap-4">
                    <Scale className="mt-1 shrink-0 text-accent-brown" size={22} aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-navy/85">
                      <strong>Disputed authorship:</strong> As literary scholar{" "}
                      <a className={SOURCE_LINK_CLASS} href="https://ajmp.uwr.edu.pl/wp-content/uploads/sites/39/2023/12/29_Szkopinski-2.pdf" target="_blank" rel="noopener noreferrer">
                        Łukasz Szkopiński examines in his study of Peuchet and Dumas <ExternalLink className="inline" size={13} />
                      </a>
                      , historians have long questioned how much of Peuchet&apos;s posthumous police memoirs came from real archives versus the pen of Étienne-Léon de Lamothe-Langon, a prolific writer known for sensationalized nineteenth-century memoirs. Disputed authorship does not prove every underlying detail was invented, but it means the 1838 Picaud text is best treated as a literary source of uncertain historical reliability rather than an authenticated criminal dossier.
                    </p>
                  </div>
                </div>
              </section>

              <HistoricalDivider icon="diamond" />

              <section aria-labelledby="chateau-dif-1815">
                <QuestionHeading id="chateau-dif-1815">
                  Was the Château d&apos;If a Real Prison—and What Happened in France in 1815?
                </QuestionHeading>
                <ShortAnswer>
                  Yes. The Château d&apos;If is a real sixteenth-century island fortress off Marseille that held political and religious prisoners for centuries, and the 1815 political panic over Napoleon&apos;s return from Elba is completely authentic history.
                </ShortAnswer>
                <figure className="not-prose my-5 flex items-center gap-4 rounded-sm border border-stone-200 bg-white/70 p-3 md:hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Chateau_d%27If.jpg/1280px-Chateau_d%27If.jpg"
                    alt="The Château d'If island fortress off the coast of Marseille"
                    width="1280"
                    height="644"
                    className="h-20 w-auto shrink-0 rounded-sm border border-stone-200"
                  />
                  <figcaption className="text-xs italic leading-relaxed text-stone-600">
                    The Château d&apos;If, a sixteenth-century fortress off Marseille that held political and religious prisoners for centuries. Photo:{" "}
                    <a
                      href="https://commons.wikimedia.org/wiki/File:Chateau_d%27If.jpg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-navy"
                    >
                      Padrecardu
                    </a>{" "}
                    (
                    <a
                      href="https://creativecommons.org/licenses/by-sa/3.0/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-navy"
                    >
                      CC BY-SA 3.0
                    </a>
                    ).
                  </figcaption>
                </figure>
                <p>
                  Built between 1524 and 1531 on a rocky islet in the Bay of Marseille under King Francis I, the{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.chateau-if.fr/en/discover/history-of-the-chateau-d-if" target="_blank" rel="noopener noreferrer">
                    Château d&apos;If <ExternalLink className="inline" size={13} />
                  </a>{" "}
                  was rapidly converted into a state prison. Over the centuries it held Protestant Huguenots, political dissidents, revolutionary orator Honoré Gabriel Riqueti, comte de Mirabeau, opponents of Napoleon III, and even German prisoners during the First World War. As the monument&apos;s{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://www.chateau-if.fr/en/discover/the-count-of-monte-cristo" target="_blank" rel="noopener noreferrer">
                    official Dumas guide <ExternalLink className="inline" size={13} />
                  </a>{" "}
                  notes, no documented prisoner ever pulled off an escape like the one in Dumas&apos;s novel—though visitors today still see cells named for Edmond Dantès and Abbé Faria.
                </p>
                <h3 id="abbe-faria-real" className="mt-8 mb-3 font-serif text-xl font-semibold text-navy">
                  Was Abbé Faria a Real Person?
                </h3>
                <p>
                  Yes—at least in name.{" "}
                  <a className={SOURCE_LINK_CLASS} href="https://en.wikipedia.org/wiki/Abb%C3%A9_Faria" target="_blank" rel="noopener noreferrer">
                    José Custódio de Faria <ExternalLink className="inline" size={13} />
                  </a>{" "}
                  (1756–1819) was a real Goan-Portuguese Catholic priest, political radical and early pioneer in the scientific study of hypnotism and suggestion in Paris. Dumas borrowed his name and reputation for brilliant eccentricity, though the real Faria neither dug escape tunnels nor left behind a secret treasure map.
                </p>
                <h3 id="france-1815" className="mt-8 mb-3 font-serif text-xl font-semibold text-navy">
                  Why Was a Letter From Elba Treason in 1815?
                </h3>
                <p>
                  Both Dumas&apos;s novel and Netflix&apos;s series open at one of the most volatile moments in French history. After abdicating in April 1814, Napoleon Bonaparte was exiled to the Mediterranean island of Elba while the Bourbon monarch Louis XVIII took the French throne. On <strong>1 March 1815</strong>, Napoleon landed near Cannes and marched north to reclaim power for the dramatic &ldquo;Hundred Days&rdquo; ending at Waterloo. During the tense months before and after that return, carrying a Bonapartist message—or being accused of doing so by an ambitious royalist prosecutor like Villefort—was genuinely enough to trigger arbitrary political detention.
                </p>
              </section>

              <HistoricalDivider icon="flourish" />

              <section aria-labelledby="ending-explained">
                <QuestionHeading id="ending-explained">
                  <em>The Countess of Monte Cristo</em> Ending Explained (vs. Dumas&apos;s Novel)
                </QuestionHeading>
                <div className="not-prose mb-5 flex items-start gap-3 rounded-sm border border-amber-300/80 bg-amber-50/90 p-4 text-sm text-navy">
                  <AlertTriangle className="mt-0.5 shrink-0 text-amber-700" size={18} aria-hidden="true" />
                  <p className="m-0 leading-relaxed">
                    <strong>Spoilers ahead:</strong> The expandable breakdown below reveals the final two episodes (Episode 7, &ldquo;Amandine,&rdquo; and Episode 8, &ldquo;Héloïse&rdquo;) of the completed French broadcast and compares them with the ending of Alexandre Dumas&apos;s novel.
                  </p>
                </div>

                <details
                  data-track-component="spoiler-ending"
                  data-track-item="countess-of-monte-cristo-ending"
                  className="group rounded-sm border border-stone-200 bg-white/75 p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg font-semibold text-navy">
                    <span>Reveal the Episode 8 ending and comparison with Dumas&apos;s novel</span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-accent-brown transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>

                  <div className="mt-5 space-y-6 border-t border-stone-200 pt-5">
                    <ShortAnswer>
                      Mercédès discovers that Amandine is her stolen biological daughter with Edmond, uses a theatrical prop pistol rather than killing Héloïse de Villefort, returns to Bertuccio, and writes a final letter to Alexandre Dumas framing her story as the inspiration for his novel.
                    </ShortAnswer>

                    <div>
                      <h3 id="amandine-mother" className="mb-2 font-serif text-xl font-semibold text-navy">
                        Who Is Amandine&apos;s Real Mother?
                      </h3>
                      <p>
                        After the staged performance prepared with Alexandre Dumas to expose the Villeforts is interrupted by a fire, Héloïse flees toward Frankfurt with Amandine. Even before learning the truth, Amandine refuses to be treated like a puppet any longer. When Mercédès catches up with them, she reveals that Amandine is her biological daughter with Edmond Dantès—born during Mercédès&apos;s captivity at the Château d&apos;If. Mercédès had been told her infant died; in reality, Héloïse, grieving the death of her own baby boy, had taken the child and raised her as Amandine de Villefort.
                      </p>
                    </div>

                    <div>
                      <h3 id="spares-heloise" className="mb-2 font-serif text-xl font-semibold text-navy">
                        Why Does Mercédès Spare Héloïse?
                      </h3>
                      <p>
                        As{" "}
                        <a className={SOURCE_LINK_CLASS} href="https://serieously.ouest-france.fr/la-comtesse-de-monte-cristo-la-fin-de-la-serie-tf1-expliquee/" target="_blank" rel="noopener noreferrer">
                          <em>Serieously</em>&apos;s finale breakdown <ExternalLink className="inline" size={13} />
                        </a>{" "}
                        and director Djibril Glissant&apos;s interview with{" "}
                        <a className={SOURCE_LINK_CLASS} href="https://www.allocine.fr/article/fichearticle_gen_carticle=1000235911.html" target="_blank" rel="noopener noreferrer">
                          <em>AlloCiné</em> <ExternalLink className="inline" size={13} />
                        </a>{" "}
                        highlight, the confrontation ties directly back to Episode 3&apos;s treasure twist: when Héloïse threatens to use a pistol, Mercédès reveals it is only a <strong>theatrical prop</strong>—one final illusion. Recovering her daughter defuses Mercédès&apos;s need for blood vengeance. Instead of killing Héloïse, she forces prosecutor Gérard de Villefort to make the truth public, cancel Amandine&apos;s arranged marriage contract and leave Amandine free to choose her own life.
                      </p>
                    </div>

                    <div>
                      <h3 id="mercedes-bertuccio" className="mb-2 font-serif text-xl font-semibold text-navy">
                        Does Mercédès End Up With Bertuccio?
                      </h3>
                      <p>
                        Yes. Earlier in Episode 8, Mercédès had left the staged spectacle to pull the badly wounded Bertuccio to safety; once he was out of danger, he urged her to go tell Amandine the truth. In the closing scene, Mercédès keeps her promise and returns to Bertuccio—finally allowing herself a new love after years defined by Edmond&apos;s death.
                      </p>
                    </div>

                    <div>
                      <h3 id="letter-to-dumas" className="mb-2 font-serif text-xl font-semibold text-navy">
                        Why Does Mercédès Write to Alexandre Dumas—and How Does the Novel End?
                      </h3>
                      <p>
                        Mercédès closes the series with a letter to Alexandre Dumas recounting how her daughter and the conspirators ended up. Within the show&apos;s universe, as Glissant told <em>AlloCiné</em>, Dumas listens to Mercédès&apos;s story and goes on to invent <em>The Count of Monte Cristo</em>—a playful fictional framing device rather than a claim about the real origins of Dumas&apos;s book.
                      </p>
                      <p>
                        In Dumas&apos;s 1844 novel, there is no stolen child between Edmond and Mercédès. Edmond ultimately recoils from the collateral damage of his own vengeance (above all the poisoning of Villefort&apos;s young son Édouard), leaves his Marseille house to Mercédès, and sails away with Haydée—leaving behind the famous parting counsel: <em>&ldquo;Wait and hope.&rdquo;</em>
                      </p>
                    </div>
                  </div>
                </details>
              </section>
            </div>

            <section className="mt-16 border-t border-stone-200 pt-8" aria-labelledby="sources-heading">
              <h2 id="sources-heading" className="mb-4 font-serif text-2xl font-semibold text-navy">
                Sources and further reading
              </h2>
              <ul className="not-prose mt-5 grid gap-3 text-sm">
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://tf1pro.com/programmes/episode/la-comtesse-de-monte-cristo-faria" target="_blank" rel="noopener noreferrer">
                    TF1 Pro: Official episode and cast notes for <em>La Comtesse de Monte-Cristo</em> <ExternalLink className="inline" size={13} />
                  </a>
                </li>
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://serieously.ouest-france.fr/la-comtesse-de-monte-cristo-tf1-pourquoi-le-tresor-de-mercedes-est-il-different-de-celui-du-livre-de-dumas/" target="_blank" rel="noopener noreferrer">
                    <em>Serieously / Ouest-France</em>: Why Mercédès&apos;s treasure differs from Dumas&apos;s novel <ExternalLink className="inline" size={13} />
                  </a>
                </li>
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://serieously.ouest-france.fr/la-comtesse-de-monte-cristo-la-fin-de-la-serie-tf1-expliquee/" target="_blank" rel="noopener noreferrer">
                    <em>Serieously / Ouest-France</em>: Finale explanation for the TF1 broadcast <ExternalLink className="inline" size={13} />
                  </a>
                </li>
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://www.allocine.fr/article/fichearticle_gen_carticle=1000235911.html" target="_blank" rel="noopener noreferrer">
                    <em>AlloCiné</em>: Co-creator and director Djibril Glissant on the ending <ExternalLink className="inline" size={13} />
                  </a>
                </li>
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://ajmp.uwr.edu.pl/wp-content/uploads/sites/39/2023/12/29_Szkopinski-2.pdf" target="_blank" rel="noopener noreferrer">
                    Łukasz Szkopiński (2023): <em>J. Peuchet, É.-L. de Lamothe-Langon et les origines du Comte de Monte-Cristo</em> <ExternalLink className="inline" size={13} />
                  </a>
                </li>
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://www.chateau-if.fr/en/discover/the-count-of-monte-cristo" target="_blank" rel="noopener noreferrer">
                    Château d&apos;If (Centre des Monuments Nationaux): The Count of Monte Cristo <ExternalLink className="inline" size={13} />
                  </a>
                </li>
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://www.chateau-if.fr/en/discover/history-of-the-chateau-d-if" target="_blank" rel="noopener noreferrer">
                    Château d&apos;If: Official history of the fortress and prison <ExternalLink className="inline" size={13} />
                  </a>
                </li>
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://www.gutenberg.org/files/1184/1184-h/1184-h.htm" target="_blank" rel="noopener noreferrer">
                    Project Gutenberg: Alexandre Dumas, <em>The Count of Monte Cristo</em> (full text) <ExternalLink className="inline" size={13} />
                  </a>
                </li>
                <li>
                  <a className={SOURCE_LINK_CLASS} href="https://www.netflix.com/tudum/articles/new-on-netflix" target="_blank" rel="noopener noreferrer">
                    Netflix Tudum: January 2027 release schedule <ExternalLink className="inline" size={13} />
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
                  href="/real-stories/the-education-of-jane-cumming"
                  className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start"
                >
                  <span className="block font-bold text-navy group-hover:text-accent-green">
                    The Education of Jane Cumming
                  </span>
                  <span className="text-xs text-stone-500">
                    The real 1810 Edinburgh court case behind the film.
                  </span>
                </Link>
                <Link
                  href="/real-stories/the-age-of-innocence-true-story"
                  className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start"
                >
                  <span className="block font-bold text-navy group-hover:text-accent-green">
                    The Age of Innocence: Real History
                  </span>
                  <span className="text-xs text-stone-500">
                    1870s New York, divorce law and Edith Wharton&apos;s letters.
                  </span>
                </Link>
                <Link
                  href="/real-stories/the-gilded-age-season-4-fact-vs-fiction"
                  className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start"
                >
                  <span className="block font-bold text-navy group-hover:text-accent-green">
                    The Gilded Age: Fact vs. Fiction
                  </span>
                  <span className="text-xs text-stone-500">
                    Real people, the Russells and the 1886 Statue of Liberty finale.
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
