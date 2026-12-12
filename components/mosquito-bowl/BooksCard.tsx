"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

type BooksCardProps = {
  placement: "intro" | "end";
  variant?: "inline";
};

const books = [
  {
    title: "The Mosquito Bowl",
    author: "Buzz Bissinger",
    isbn: "9780062879936",
    cover: "https://www.velato.app/shelves/mosquito-bowl/The_Mosquito_Bowl.jpg",
  },
  {
    title: "Third Down and a War to Go",
    author: "Terry Frei",
    isbn: "9780870203848",
    cover: "https://www.velato.app/shelves/mosquito-bowl/Third_Down_and_a_War_to_Go.jpg",
  },
  {
    title: "With the Old Breed",
    author: "E. B. Sledge",
    isbn: "9780891419198",
    cover: "https://www.velato.app/shelves/mosquito-bowl/With_the_Old_Breed.jpg",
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
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-center bg-navy p-2 text-center text-white">
          <span className="break-words font-serif text-xs leading-tight">{book.title}</span>
        </div>
      )}
    </div>
  );
}

export default function BooksCard({ placement, variant }: BooksCardProps) {
  const compact = variant === "inline" || placement === "intro";
  const href = `https://www.velato.app/shelves/mosquito-bowl?utm_source=thevenetiaproject&utm_medium=referral&utm_campaign=mosquito_bowl_reading_guide&utm_content=fact_vs_fiction_${placement}`;

  if (compact) {
    return (
      <aside className="not-prose my-8" aria-label="Further reading about the Mosquito Bowl and the Pacific War">
        <a
          href={href}
          className="group block border-y border-stone-300/80 py-5 text-left no-underline transition-colors hover:bg-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-brown"
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "clamp(68px, 22vw, 98px) minmax(0, 1fr)",
              gap: "16px",
              alignItems: "start",
            }}
          >
            <Cover book={books[0]} />
            <div className="min-w-0">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-accent-brown">
                Further reading
              </p>
              <h3 className="mb-2 font-serif text-xl font-semibold leading-tight text-navy">
                Watched <em>The Mosquito Bowl</em>? Read the book.
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-navy/80">
                Begin with Buzz Bissinger&apos;s nonfiction account, then explore the real Wisconsin players, Guadalcanal, Okinawa, and the Marines&apos; own memoirs.
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent-brown group-hover:underline">
                Explore the reading list
                <ArrowRight
                  size={15}
                  className="shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
              <p className="mt-2 text-xs text-stone-500">A curated guide on Velato</p>
            </div>
          </div>
        </a>
      </aside>
    );
  }

  return (
    <aside className="not-prose" aria-label="Books about the Mosquito Bowl and the Pacific War">
      <a
        href={href}
        className="group block border-y border-stone-300/80 bg-white/30 px-4 py-7 text-center no-underline transition-colors hover:bg-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-brown sm:px-8 sm:py-9"
      >
        <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-accent-brown">
          Further reading
        </p>
        <h3 className="font-serif text-3xl font-semibold leading-tight text-navy">
          Beyond the Netflix film
        </h3>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-navy/80">
          Discover the book behind the movie, the 1942 Wisconsin Badgers, and firsthand accounts of Guadalcanal and Okinawa.
        </p>
        <div
          className="mx-auto my-6"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            alignItems: "end",
            gap: "12px",
            width: "100%",
            maxWidth: "350px",
          }}
        >
          {books.map((book) => (
            <Cover key={book.isbn} book={book} />
          ))}
        </div>
        <span className="inline-flex items-center justify-center gap-2 border border-accent-brown px-4 py-3 text-sm font-semibold text-accent-brown transition-colors group-hover:bg-accent-brown group-hover:text-white">
          Explore the 10 recommended books
          <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
        </span>
        <p className="mt-3 text-xs text-stone-500">A curated reading list on Velato</p>
      </a>
    </aside>
  );
}
