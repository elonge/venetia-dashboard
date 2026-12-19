"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

type BooksCardProps = {
  placement: "intro" | "end";
};

const books = [
  {
    title: "The Social Graces",
    author: "Renée Rosen",
    isbn: "9781984802811",
    cover: "https://www.velato.app/shelves/the-gilded-age-season-4/the-social-graces.jpg",
  },
  {
    title: "The Age of Innocence",
    author: "Edith Wharton",
    isbn: "9780143134817",
    cover: "https://www.velato.app/shelves/the-gilded-age-season-4/the-age-of-innocence.jpg",
  },
  {
    title: "Black Gotham",
    author: "Carla L. Peterson",
    isbn: "9780300181746",
    cover: "https://www.velato.app/shelves/the-gilded-age-season-4/black-gotham.jpg",
  },
];

function Cover({ book }: { book: (typeof books)[number] }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className="relative overflow-hidden rounded-sm bg-stone-200 shadow-md"
      style={{ width: "100%", aspectRatio: "2 / 3" }}
    >
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={book.cover}
          alt={`${book.title} by ${book.author}`}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-contain"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-center bg-navy p-2 text-center text-white">
          <span className="break-words font-serif text-xs leading-tight">{book.title}</span>
        </div>
      )}
    </div>
  );
}

export default function BooksCard({ placement }: BooksCardProps) {
  const href = `https://www.velato.app/shelves/the-gilded-age-season-4?utm_source=thevenetiaproject&utm_medium=referral&utm_campaign=gilded_age_season_4_reading_guide&utm_content=${placement}`;

  if (placement === "intro") {
    return (
      <aside className="not-prose my-8" aria-label="Further reading about The Gilded Age Season 4">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group block border-y border-stone-300/80 py-5 text-left no-underline transition-colors hover:bg-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-brown"
        >
          <div className="grid grid-cols-[clamp(68px,22vw,98px)_minmax(0,1fr)] items-start gap-4">
            <Cover book={books[0]} />
            <div className="min-w-0">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-accent-brown">Further reading</p>
              <h3 className="mb-2 font-serif text-xl font-semibold leading-tight text-navy">
                Begin with <em>The Social Graces</em>
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-navy/80">
                Renée Rosen imagines the society rivalry between Caroline Astor and Alva Vanderbilt from both sides.
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent-brown group-hover:underline">
                Explore the reading list
                <ArrowRight size={15} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
              <p className="mt-2 text-xs text-stone-500">A curated guide on Velato</p>
            </div>
          </div>
        </a>
      </aside>
    );
  }

  return (
    <aside className="not-prose" aria-label="Further reading about The Gilded Age Season 4">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group block border-y border-stone-300/80 bg-white/30 px-4 py-8 text-center no-underline transition-colors hover:bg-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-brown sm:px-8"
      >
        <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-accent-brown">Further reading</p>
        <h3 className="font-serif text-3xl font-semibold leading-tight text-navy">Read alongside Season 4</h3>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-navy/80">
          Travel from the Astors’ ballroom to Black Brooklyn and across the Atlantic with an American duchess.
        </p>
        <div className="mx-auto my-6 grid w-full max-w-[350px] grid-cols-3 items-end gap-3">
          {books.map((book) => (
            <Cover key={book.isbn} book={book} />
          ))}
        </div>
        <span className="mt-6 inline-flex items-center justify-center gap-2 border border-accent-brown px-4 py-3 text-sm font-semibold text-accent-brown transition-colors group-hover:bg-accent-brown group-hover:text-white">
          Explore the 10 recommended books
          <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
        </span>
        <p className="mt-3 text-xs text-stone-500">A curated reading list on Velato</p>
      </a>
    </aside>
  );
}
