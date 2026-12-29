"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Recheck all six retail listings in TireWeb before changing this date.
const expires = Date.parse("2026-12-29T21:24:00Z") + 7 * 86400000;
const tires = [
  ["2361913", "Kumho", "Solus TA11", "205/55R16", "91V", 10323, 17717],
  ["2361853", "Kumho", "Solus TA11", "225/65R17", "102V", 12202, 17717],
  ["2361883", "Kumho", "Solus TA11", "235/65R17", "104V", 13088, 17717],
  ["2285553", "Kumho", "Solus TA51A", "225/65R17", "102H", 17098, 35095],
  ["2360763", "Kumho", "Solus 4S HA32 SUV", "225/65R17", "106V", 17658, 36251],
  ["T432556", "Nokian", "Remedy WRG5", "225/65R17", "106H", 21430, 36088],
] as const;

export function FeaturedTires() {
  const row = useRef<HTMLUListElement>(null);
  const [fresh, setFresh] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const update = () => setFresh(Date.now() < expires);
    update();
    const timer = window.setTimeout(update, Math.max(0, expires - Date.now()));
    window.addEventListener("pageshow", update);
    document.addEventListener("visibilitychange", update);
    const el = row.current!;
    const measure = () => setEdges({ start: el.scrollLeft < 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pageshow", update);
      document.removeEventListener("visibilitychange", update);
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, []);
  function move(direction: number) {
    const el = row.current!;
    el.scrollBy({ left: direction * (el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left) });
  }
  return (
    <section aria-labelledby="featured-title" className="bg-primary text-white">
      <div className="bg-accent">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-6">
          <h2 id="featured-title" className="text-2xl font-extrabold uppercase leading-none sm:text-4xl">Affordable Tires. Delivered.</h2>
          <div className="flex shrink-0 gap-1">
            {[-1,1].map(d => <button key={d} type="button" aria-label={d < 0 ? "Previous tires" : "Next tires"}
              disabled={d < 0 ? edges.start : edges.end} onClick={() => move(d)}
              className="size-11 rounded-md border border-white/70 text-2xl disabled:opacity-40">{d < 0 ? "←" : "→"}</button>)}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6">
        <ul ref={row} className="grid snap-x snap-mandatory auto-cols-[calc(50%_-_5px)] grid-flow-col gap-[10px] overflow-x-auto overscroll-x-contain pb-2 sm:auto-cols-[calc(33.333%_-_7px)] lg:auto-cols-[calc(25%_-_8px)]">
          {tires.map(([sku,brand,model,size,rating,cents,image]) => (
            <li key={sku} className="snap-start rounded-lg bg-white text-primary">
              <a href="#tire-search" className="flex h-full flex-col rounded-lg p-2.5 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-accent sm:p-4">
                <Image src={"/images/tire-" + image + ".jpg"} alt="" loading={sku === "2361913" || sku === "2361853" ? "eager" : "lazy"} unoptimized width={210} height={210}
                  className="h-24 w-full object-contain sm:h-36" onError={event => { event.currentTarget.style.visibility = "hidden"; }} />
                <span className="mt-2 text-xs font-extrabold uppercase tracking-wider text-accent">{brand}</span>
                <h3 className="mb-2 text-lg font-extrabold leading-tight sm:text-xl">{model}</h3>
                <span className="mt-auto text-sm font-semibold">{size} <span className="text-xs text-muted">{rating}</span></span>
                <span className="my-2 flex min-h-8 flex-wrap items-baseline gap-1 font-bold">
                  {fresh ? <><strong className="text-xl sm:text-2xl">${(cents / 100).toFixed(2)}</strong><span className="text-xs">/ tire</span></> : "Check current price"}
                </span>
                <span className="flex min-h-11 items-center justify-center rounded-md bg-accent text-sm font-bold text-white">Shop Tires →</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-white/90">
          {fresh && "Prices and availability may change. "}Select Shop Tires, then enter your vehicle or size to check fit and current pricing.
          Free shipping to the lower 48 states on eligible tires.
        </p>
      </div>
    </section>
  );
}
