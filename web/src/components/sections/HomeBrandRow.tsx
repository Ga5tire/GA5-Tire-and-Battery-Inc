"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { stockedBrands } from "@/content/brands";

export function HomeBrandRow() {
  const list = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  const [over, setOver] = useState(false);
  useEffect(() => {
    const row = list.current;
    if (!row || paused || over) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (document.hidden || reduce.matches || row.matches(":focus-within")) return;
      const max = row.scrollWidth - row.clientWidth;
      if (max <= 0) return;
      const step = (row.firstElementChild?.clientWidth ?? 160) + 12;
      row.scrollTo({ left: row.scrollLeft >= max - 2 ? 0 : row.scrollLeft + step, behavior: "smooth" });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [paused, over]);
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 text-center">
      <p className="shrink-0 text-2xl sm:text-3xl font-black uppercase tracking-wide text-primary">Shop Tires by Brand</p>
      <ul ref={list} aria-label="Tire brands"
        onMouseEnter={() => setOver(true)} onMouseLeave={() => setOver(false)}
        onPointerDown={() => setPaused(true)} onWheel={() => setPaused(true)}
        className="flex w-full overflow-x-auto snap-x gap-3 p-2">
        {stockedBrands.map((brand) => (
          <li className="shrink-0" key={brand.name}>
            <Link
              href={`/shop/tires?brand=${brand.slug}`}
              aria-label={`Shop ${brand.name} tires`}
              className="flex snap-start h-[72px] w-40 justify-center items-center shadow-sm transition hover:shadow-lg hover:border-accent rounded-lg border border-primary/10 bg-white px-3"
            >
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                width={250}
                height={57}
                className="h-12 w-full max-w-36 object-contain"
              />
            </Link>
          </li>
        ))}
      </ul>
      <button type="button" className="motion-reduce:hidden self-center px-4 py-3 font-bold text-primary underline" onClick={() => { setOver(false); setPaused(!paused); }}>
        {paused ? "Play brand carousel" : "Pause brand carousel"}
      </button>
      <Link href="/shop/tires" className="shrink-0 self-center text-lg font-bold text-accent hover:underline lg:self-center">
        Explore All Tire Brands
      </Link>
    </div>
  );
}

