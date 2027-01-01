"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink, Info, List } from "lucide-react";
import BooksCard from "@/components/mosquito-bowl/BooksCard";

type QuestionHeadingProps = { children: React.ReactNode };

function QuestionHeading({ children }: QuestionHeadingProps) {
  return (
    <h2 className="mb-4 font-serif text-[1.75rem] font-semibold leading-tight text-accent-brown md:text-[1.95rem]">
      {children}
    </h2>
  );
}

function Verdict({
  children,
  answer,
  tone = "true",
}: {
  children: React.ReactNode;
  answer: string;
  tone?: "true" | "fiction" | "mixed";
}) {
  const border =
    tone === "true"
      ? "border-accent-green/30"
      : tone === "fiction"
        ? "border-accent-amber/40"
        : "border-accent-brown/30";

  return (
    <div className={`mb-4 rounded-sm border-l-4 bg-white/50 p-6 ${border}`}>
      <p className="mb-2 font-bold text-navy">The Short Answer: {answer}</p>
      <p className="m-0">{children}</p>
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
      aria-hidden="true"
      className={`flex transform items-center justify-center py-12 text-stone-900 opacity-40 transition-all duration-1000 ${
        isVisible ? "translate-y-0" : "translate-y-4 opacity-0"
      }`}
    >
      <div className="mr-4 hidden h-px w-12 bg-current opacity-50 md:block" />
      {icon === "flourish" ? (
        <svg width="42" height="14" viewBox="0 0 42 14" fill="none" stroke="currentColor">
          <path d="M21 7C26 7 28 2 33 2C38 2 41 5 41 7C41 9 38 12 33 12C28 12 26 7 21 7Z" />
          <path d="M21 7C16 7 14 2 9 2C4 2 1 5 1 7C1 9 4 12 9 12C14 12 16 7 21 7Z" />
          <circle cx="21" cy="7" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      ) : icon === "ink" ? (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 20H19V14C19 14 19 10 16 8V5H8V8C5 10 5 14 5 14V20Z" />
          <path d="M12 15L15 3M8 20L5 22M16 20L19 22" />
        </svg>
      ) : (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2C12 2 4.5 9 4.5 15C4.5 19.5 7.5 22 12 22C16.5 22 19.5 19.5 19.5 15C19.5 9 12 2 12 2Z" />
          <path d="M12 2V13M12 22C12 22 10 18 10 15M12 22C12 22 14 18 14 15" />
        </svg>
      )}
      <div className="ml-4 hidden h-px w-12 bg-current opacity-50 md:block" />
    </div>
  );
}

const SECTIONS = [
  { id: "who-dies", title: "Who Dies & Who Survives" },
  { id: "true-story", title: "Is It a True Story?" },
  { id: "real-game", title: "The Real 1944 Game" },
  { id: "score", title: "The Final Score" },
  { id: "four-marines", title: "The Four Marines" },
  { id: "george-murphy", title: "George Murphy" },
  { id: "college-rivalry", title: "College Rivalry" },
  { id: "tarawa", title: "The Tarawa Sequence" },
  { id: "okinawa-deaths", title: "Deaths at Okinawa" },
  { id: "mclaughry", title: "McLaughry's Survival" },
  { id: "dog-tags", title: "Buried Dog Tags" },
  { id: "casualties", title: "15 of 65 Killed" },
  { id: "name", title: "The Name" },
];

export default function MosquitoBowlTrueStoryPage() {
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
              <span>Fact vs. Fiction Guide</span>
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
                href="/precipice-fact-vs-fiction"
                className="group flex items-center gap-2 text-xs font-bold text-navy transition-colors hover:text-accent-green"
              >
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                Precipice: Fact vs. Fiction
              </Link>
              <Link
                href="/sisi/the-empress-fact-vs-fiction"
                className="group flex items-center gap-2 text-xs font-bold text-navy transition-colors hover:text-accent-green"
              >
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                The Empress: Fact vs. Fiction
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
                    <BookOpen size={14} />
                    <span>Historical Guide • Film Fact-Check</span>
                  </div>
                  <h1 className="mb-6 font-serif text-4xl font-bold text-navy md:text-5xl">
                    Is Netflix&apos;s <span className="italic">The Mosquito Bowl</span> a True Story? Fact vs. Fiction
                  </h1>
                  <p className="font-serif text-xl italic text-navy/80">
                    Who dies, who survives, the real 1944 Guadalcanal football game, and what Netflix&apos;s movie changes about Tarawa and Okinawa.
                  </p>
                  <div className="mt-5 border-l-2 border-accent-brown bg-stone-100/90 p-4 text-sm text-navy/85 not-italic">
                    <span className="font-bold text-navy">Spoiler warning:</span>{" "}
                    this guide discusses the film&apos;s ending and identifies which of the four central Marines survived the war.
                  </div>
                </div>
                <figure className="not-prose w-full border-4 border-[#FDFBF7] shadow-md md:w-[190px] md:shrink-0">
                  <Image
                    src="/mosquito-bowl/mosquito-bowl-guadalcanal-illustration.png"
                    alt="Illustration of Marines playing an improvised football game on Guadalcanal in 1944"
                    width={1096}
                    height={1434}
                    priority
                    sizes="(min-width: 768px) 190px, 100vw"
                    className="block h-auto w-full rounded-sm"
                  />
                  <figcaption className="mt-2 text-sm italic text-stone-500">
                    Original illustration of the Christmas Eve 1944 game.
                  </figcaption>
                </figure>
              </div>
            </header>

            <div className="space-y-12">
              <section id="who-dies" className="scroll-mt-20">
                <QuestionHeading>Who Dies in The Mosquito Bowl — and Who Survives?</QuestionHeading>
                <Verdict
                  answer="Three of the four main Marines—and 15 of the 65 players overall—died at Okinawa. Only John McLaughry survived among the movie's four leads."
                  tone="mixed"
                >
                  They do <strong>not</strong> all die, but the losses among the central players are devastating. Tony Butkovich, Bob Bauman, Dave Schreiner, and supporting player George Murphy were all killed during the Battle of Okinawa between April and June 1945. John McLaughry was the sole survivor among the film&apos;s four leads and lived until 2007.
                </Verdict>

                <div className="not-prose my-6 overflow-x-auto rounded-sm border border-stone-200 bg-white/80 shadow-sm">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-stone-200 bg-stone-100/90 text-[11px] font-black uppercase tracking-[0.14em] text-navy">
                        <th className="px-4 py-3">Real Marine (Actor)</th>
                        <th className="px-4 py-3">Regiment &amp; College</th>
                        <th className="px-4 py-3">Fate</th>
                        <th className="px-4 py-3">Date &amp; Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200/70 text-slate">
                      <tr>
                        <td className="px-4 py-3 font-semibold text-navy">
                          Tony Butkovich <span className="font-normal text-stone-500">(Ray Nicholson)</span>
                        </td>
                        <td className="px-4 py-3">29th Marines · Purdue</td>
                        <td className="px-4 py-3 font-bold text-accent-brown">Killed in action</td>
                        <td className="px-4 py-3">April 18, 1945 at Okinawa</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-navy">
                          George Murphy <span className="font-normal text-stone-500">(Brent Comer)</span>
                        </td>
                        <td className="px-4 py-3">29th Marines · Notre Dame</td>
                        <td className="px-4 py-3 font-bold text-accent-brown">Killed in action</td>
                        <td className="px-4 py-3">May 1945 at Sugar Loaf Hill, Okinawa</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-navy">
                          Bob Bauman <span className="font-normal text-stone-500">(Bill Skarsgård)</span>
                        </td>
                        <td className="px-4 py-3">4th Marines · Wisconsin</td>
                        <td className="px-4 py-3 font-bold text-accent-brown">Killed in action</td>
                        <td className="px-4 py-3">June 6, 1945 at Okinawa</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-navy">
                          Dave Schreiner <span className="font-normal text-stone-500">(Tom Francis)</span>
                        </td>
                        <td className="px-4 py-3">4th Marines · Wisconsin</td>
                        <td className="px-4 py-3 font-bold text-accent-brown">Died of wounds</td>
                        <td className="px-4 py-3">Wounded June 20; died June 21, 1945 at Okinawa</td>
                      </tr>
                      <tr className="bg-accent-green/5">
                        <td className="px-4 py-3 font-semibold text-navy">
                          John McLaughry <span className="font-normal text-stone-500">(Nicholas Galitzine)</span>
                        </td>
                        <td className="px-4 py-3">4th Marines · Brown / NY Giants</td>
                        <td className="px-4 py-3 font-bold text-accent-green">Survived</td>
                        <td className="px-4 py-3">Returned home, coached college football; died in 2007 (age 90)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p>
                  Across the full roster of <strong>65 Marines</strong> who played in the Christmas Eve 1944 game, <strong>15 were killed</strong> at Okinawa (some counts say 14 of 64) and roughly 20 more were wounded. Unlike the movie&apos;s compressed climax, Butkovich, Murphy, Bauman, and Schreiner died weeks apart in separate actions across the Okinawa campaign.
                </p>
              </section>

              <HistoricalDivider icon="flourish" />

              <section id="true-story" className="scroll-mt-20">
                <QuestionHeading>Is The Mosquito Bowl Based on a True Story?</QuestionHeading>
                <Verdict answer="Yes—but it combines a documented game and four real lives into one streamlined wartime journey." tone="mixed">
                  The Mosquito Bowl really was played on Guadalcanal on Christmas Eve 1944. John McLaughry, Tony Butkovich, Bob Bauman, and Dave Schreiner were real football standouts who became Marines, and three died at Okinawa. The movie changes when and where the men met, places them together at Tarawa, and reshapes separate deaths into a single dramatic arc.
                </Verdict>
                <p>
                  Peter Berg&apos;s 2026 Netflix war drama, released on November 25, adapts Buzz Bissinger&apos;s 2022 nonfiction book, <em>The Mosquito Bowl: A Game of Life and Death in World War II</em>. Its historical foundation is unusually strong; its scene-by-scene chronology is not literal.
                </p>
                <div className="mt-4 flex items-start gap-4 rounded-sm bg-stone-100 p-4">
                  <Info className="mt-1 shrink-0 text-stone-400" size={20} />
                  <p className="m-0 text-sm italic text-stone-600">
                    Accuracy key: “true” means the central event is documented. It does not mean every line of dialogue or private moment can be verified.
                  </p>
                </div>
                <BooksCard placement="intro" variant="inline" />
              </section>

              <HistoricalDivider icon="ink" />

              <section id="real-game" className="scroll-mt-20">
                <QuestionHeading>Did the Mosquito Bowl Football Game Really Happen?</QuestionHeading>
                <Verdict answer="Yes. The 4th and 29th Marine Regiments played on Guadalcanal on December 24, 1944.">
                  The men of the 6th Marine Division were staging for a still-secret operation—Okinawa—when a regimental argument over football talent grew into an organized Christmas Eve game.
                </Verdict>
                <p>
                  It was more elaborate than the word “impromptu” suggests. The Marines printed programs, built goalposts, assigned officials, assembled bands, and broadcast the action over the Armed Forces Radio service. At least 1,500 spectators surrounded a field of hard-packed earth and coral; later recollections put the crowd much higher.
                </p>
              </section>

              <HistoricalDivider icon="nib" />

              <section id="score" className="scroll-mt-20">
                <QuestionHeading>Who Won the Real Mosquito Bowl?</QuestionHeading>
                <Verdict answer="Nobody. The game ended in a 0-0 tie.">
                  The teams began with touch-football rules, but the contest became fully physical. The coral tore through uniforms and skin. A late interception by the 4th Marines stopped the 29th Marines&apos; final drive, and neither side scored.
                </Verdict>
                <p>
                  The scoreless result is part of the documented history, but the film does not present it as a conventional sports climax. The game appears as a brief emotional respite, and director Peter Berg has said he did not even track the score in the finished cut. The point of the sequence is the joy the men recover for a few minutes—not who wins.
                </p>
              </section>

              <HistoricalDivider icon="flourish" />

              <section id="four-marines" className="scroll-mt-20">
                <QuestionHeading>Were the Movie&apos;s Four Football Stars Real Marines?</QuestionHeading>
                <Verdict answer="Yes, but they were not all teammates.">
                  McLaughry, Bauman, and Schreiner represented the 4th Marines. Butkovich played for the rival 29th Marines. The real game brought them onto opposite sides of the same field rather than uniting all four in one squad.
                </Verdict>
                <ul>
                  <li><strong>John McLaughry</strong> <span className="text-stone-500">(Nicholas Galitzine)</span> captained Brown, played for the New York Giants, and helped organize the 4th Marines&apos; team.</li>
                  <li><strong>Tony Butkovich</strong> <span className="text-stone-500">(Ray Nicholson)</span> led the nation in rushing during Purdue&apos;s undefeated 1943 season and was an NFL first-round draft pick.</li>
                  <li><strong>Bob Bauman</strong> <span className="text-stone-500">(Bill Skarsgård; spelled “Baumann” in some Wisconsin archives)</span> was a Wisconsin tackle and punter, drafted by the Chicago Bears after joining the Marines.</li>
                  <li><strong>Dave Schreiner</strong> <span className="text-stone-500">(Tom Francis)</span> was a two-time All-American at Wisconsin and the Big Ten&apos;s 1942 most valuable player.</li>
                </ul>
              </section>

              <HistoricalDivider icon="ink" />

              <section id="george-murphy" className="scroll-mt-20">
                <QuestionHeading>Was George Murphy a Real Marine, and How Did He Die?</QuestionHeading>
                <Verdict answer="Yes. The Notre Dame captain played in the real Mosquito Bowl and was killed at Sugar Loaf on Okinawa." tone="mixed">
                  George Murphy, played by Brent Comer, served with the 29th Marines and led a platoon during the struggle for Sugar Loaf Hill. He was killed in May 1945, three months before Japan surrendered.
                </Verdict>
                <p>
                  Murphy is not one of the film&apos;s four top-billed players, but he is an important supporting character and another real football captain whose future ended at Okinawa. Accounts of his final action differ. Bissinger&apos;s reconstruction says Murphy protested an order for another assault because his men lacked grenades; an official history instead says he requested permission to withdraw, was refused, brought his surviving men down anyway, and was killed by a fragment while stopping to help a wounded Marine. The disagreement is a reminder that even documented battlefield history can remain unsettled.
                </p>
              </section>

              <HistoricalDivider icon="nib" />

              <section id="college-rivalry" className="scroll-mt-20">
                <QuestionHeading>Did Butkovich Play Against Schreiner and Bauman in College?</QuestionHeading>
                <Verdict answer="No. The movie's face-to-face college rivalry is invented." tone="fiction">
                  Schreiner&apos;s final Wisconsin season was 1942. Butkovich&apos;s breakout year at Purdue came in 1943, after Schreiner had left college football. The film brings their careers together early so its central characters share a rivalry before military service.
                </Verdict>
                <p>
                  Their achievements are real; the on-screen matchup and the personal friction built around it are narrative devices.
                </p>
              </section>

              <HistoricalDivider icon="nib" />

              <section id="tarawa" className="scroll-mt-20">
                <QuestionHeading>Did the Four Men Fight Together at Tarawa?</QuestionHeading>
                <Verdict answer="No. The Tarawa sequence is the movie's largest chronological compression." tone="fiction">
                  The Battle of Tarawa took place in November 1943. The film sends its four leads through that battle together, but the historical men were not a four-man group there—and Butkovich was still playing at Purdue during the 1943 season.
                </Verdict>
                <p>
                  Tarawa gives the film a shared combat ordeal before Guadalcanal. It conveys the violence of the Pacific War, but it should not be read as the four men&apos;s literal service record.
                </p>
              </section>

              <HistoricalDivider icon="flourish" />

              <section id="okinawa-deaths" className="scroll-mt-20">
                <QuestionHeading>Did Butkovich, Bauman, and Schreiner Die at Okinawa?</QuestionHeading>
                <Verdict answer="Yes—but on different dates and in separate actions." tone="mixed">
                  Tony Butkovich was killed on April 18, 1945. Bob Bauman was killed on June 6. Dave Schreiner was mortally wounded on June 20 and died the next day, June 21, as organized resistance on Okinawa was collapsing.
                </Verdict>
                <p>
                  The movie concentrates their fates for dramatic force. The truthful core is devastating enough: three of its four central athletes died during the same battle, but not side by side in one final firefight.
                </p>
              </section>

              <HistoricalDivider icon="ink" />

              <section id="mclaughry" className="scroll-mt-20">
                <QuestionHeading>Did John McLaughry Survive the War?</QuestionHeading>
                <Verdict answer="Yes. He was the only one of the film's four central men to return home.">
                  McLaughry survived Okinawa, reunited with his wife, raised three children, continued painting, and coached football at Amherst, Union, and Brown. He died in 2007 at age 90.
                </Verdict>
                <p>
                  The film&apos;s portrayal of McLaughry carrying the memory of the other men for the rest of his life reflects his real post-war role as the survivor who lived long enough to tell their story.
                </p>
              </section>

              <HistoricalDivider icon="flourish" />

              <section id="dog-tags" className="scroll-mt-20">
                <QuestionHeading>Did John McLaughry Really Bury the Dog Tags?</QuestionHeading>
                <Verdict answer="Unverified—no documented historical record confirms it." tone="mixed">
                  No documented historical record confirms that John McLaughry ceremonially buried his friends&apos; dog tags (including Tony Butkovich&apos;s). The scene should be treated as unverified or symbolic rather than established fact.
                </Verdict>
                <p>
                  In real life, Butkovich, Bauman, and Schreiner died weeks apart in separate units and separate phases of the Battle of Okinawa—between April 18 and June 21, 1945. While McLaughry carried the memory of his fallen friends for the rest of his life, the ceremonial dog-tag burial at the film&apos;s ending has no documented confirmation and is best read as a symbolic tribute rather than a verified chronicle.
                </p>
              </section>

              <HistoricalDivider icon="nib" />

              <section id="casualties" className="scroll-mt-20">
                <QuestionHeading>Were 15 of the 65 Players Killed at Okinawa?</QuestionHeading>
                <Verdict answer="Yes. That closing statistic is grounded in the historical record.">
                  Sixty-five Marines took part in the Christmas Eve game. Fifteen were killed at Okinawa a few months later, and roughly 20 more were wounded.
                </Verdict>
                <p>
                  That casualty count explains why the game became more than a wartime curiosity. It preserves a final afternoon when dozens of men could still be athletes and rivals before the invasion changed their lives.
                </p>
                <div className="mt-4 flex items-start gap-4 rounded-sm bg-stone-100 p-4">
                  <Info className="mt-1 shrink-0 text-stone-400" size={20} />
                  <p className="m-0 text-sm italic text-stone-600">
                    Why do some accounts say 14 of 64? Buzz Bissinger, TIME, and several later histories use 15 deaths among 65 players; Netflix&apos;s Tudum guide uses 14 among 64. The difference appears to come from how the surviving roster is counted. This guide follows the 15-of-65 figure while noting that the published record is not unanimous.
                  </p>
                </div>
              </section>

              <HistoricalDivider icon="flourish" />

              <section id="name" className="scroll-mt-20">
                <QuestionHeading>Why Was It Called the Mosquito Bowl?</QuestionHeading>
                <Verdict answer="The contemporary billing was the Football Classic; 'Mosquito Bowl' became the lasting nickname." tone="mixed">
                  The name is commonly linked to the Mosquito Network, the Armed Forces Radio service that broadcast the game across the South Pacific—not simply to the island&apos;s insects.
                </Verdict>
                <p>
                  Surviving accounts use both names. “Mosquito Bowl” endured because it captured the game&apos;s improvised Pacific setting and distinguished it from the formal bowl games being played at home.
                </p>
              </section>
            </div>

            <div className="mt-12 md:mt-16">
              <BooksCard placement="end" />
            </div>

            <section className="mt-16 border-t border-stone-200 pt-8" aria-labelledby="sources-heading">
              <h2 id="sources-heading" className="mb-4 font-serif text-2xl font-semibold text-navy">
                Sources and further reading
              </h2>
              <p className="text-sm text-stone-600">
                This guide compares the film with Marine Corps history, university records, contemporary reporting, and Buzz Bissinger&apos;s documented account. Where eyewitness versions differ—especially around individual deaths—we avoid presenting one disputed reconstruction as certain.
              </p>
              <ul className="not-prose mt-5 grid gap-3 text-sm">
                <li>
                  <a className="inline-flex items-center gap-2 font-semibold text-accent-brown hover:text-navy" href="https://www.mca-marines.org/wp-content/uploads/The_Football_Classic-1.pdf" target="_blank" rel="noopener noreferrer">
                    Marine Corps Association: “The Football Classic” <ExternalLink size={14} />
                  </a>
                </li>
                <li>
                  <a className="inline-flex items-center gap-2 font-semibold text-accent-brown hover:text-navy" href="https://time.com/article/2026/10/30/the-true-story-behind-the-mosquito-bowl/" target="_blank" rel="noopener noreferrer">
                    TIME: The true story behind the film <ExternalLink size={14} />
                  </a>
                </li>
                <li>
                  <a className="inline-flex items-center gap-2 font-semibold text-accent-brown hover:text-navy" href="https://uwbadgers.com/news/2015/6/21/Remembering_a_hero_Dave_Schreiner_s_death_70_years_later" target="_blank" rel="noopener noreferrer">
                    Wisconsin Badgers: Remembering Dave Schreiner <ExternalLink size={14} />
                  </a>
                </li>
                <li>
                  <a className="inline-flex items-center gap-2 font-semibold text-accent-brown hover:text-navy" href="https://www.netflix.com/tudum/articles/the-mosquito-bowl-movie-true-story" target="_blank" rel="noopener noreferrer">
                    Netflix Tudum: the real Marines and the adaptation <ExternalLink size={14} />
                  </a>
                </li>
              </ul>
              <p className="mt-6 text-xs text-stone-500">Published December 12, 2026 • Updated December 15, 2026.</p>
            </section>

            <footer className="mt-16 border-t border-stone-200 pt-8 text-center md:mt-20 md:pt-10 md:text-left">
              <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-stone-400">
                More Fact vs. Fiction Guides
              </h2>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
                <Link href="/real-stories/the-education-of-jane-cumming" className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start">
                  <span className="font-bold text-navy group-hover:text-accent-green">The Education of Jane Cumming: True Story</span>
                  <span className="text-xs text-stone-500">The 1810 Edinburgh libel case and real lives behind the film.</span>
                </Link>
                <Link href="/real-stories/the-gilded-age-season-4-fact-vs-fiction" className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start">
                  <span className="font-bold text-navy group-hover:text-accent-green">The Gilded Age Season 4: Fact vs. Fiction</span>
                  <span className="text-xs text-stone-500">Who was real and what HBO changed in 1886 New York.</span>
                </Link>
                <Link href="/precipice-fact-vs-fiction" className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start">
                  <span className="font-bold text-navy group-hover:text-accent-green">Precipice by Robert Harris</span>
                  <span className="text-xs text-stone-500">The novel checked against Asquith&apos;s surviving letters.</span>
                </Link>
                <Link href="/sisi/the-empress-fact-vs-fiction" className="group flex flex-col items-center gap-1 rounded-sm border border-stone-200 bg-stone-50 p-4 transition-colors hover:bg-stone-100 md:items-start">
                  <span className="font-bold text-navy group-hover:text-accent-green">Netflix&apos;s The Empress</span>
                  <span className="text-xs text-stone-500">Sisi&apos;s real life versus the final season.</span>
                </Link>
              </div>
            </footer>
          </article>
        </main>
      </div>
    </div>
  );
}
