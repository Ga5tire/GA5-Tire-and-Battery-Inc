"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { TireCartButton } from "@/components/layout/TireCartButton";

const brands = [
  ["Michelin", "michelin"], ["Goodyear", "goodyear"],
  ["Bridgestone", "bridgestone"], ["Continental", "continental"],
  ["Pirelli", "pirelli"], ["Cooper", "cooper"],
  ["Hankook", "hankook"], ["Kumho", "kumho"],
  ["General Tire", "general"], ["Falken", "falken"], ["Dunlop", "dunlop"],
] as const;

const links = [
  ["Home", "/"], ["Shop Tires", "/shop/tires"],
  ["Shop Batteries", "/shop/batteries"], ["Deals & Rebates", "/deals"],
  ["Installer Opportunities", "/partners"], ["FAQ", "/faq"],
  ["About Us", "/about"], ["Contact Us", "/contact"],
] as const;

export function SiteHeader() {
  const [panel, setPanel] = useState<"menu" | "brands" | null>(null);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const brandButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!panel) return;
    function outside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setPanel(null);
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPanel(null);
        (panel === "menu" ? menuButton : brandButton).current?.focus();
      }
    }
    function closeOnResize() { setPanel(null); }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", closeOnResize);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("resize", closeOnResize);
    };
  }, [panel]);

  const close = () => setPanel(null);
  return (
    <header ref={header} className="sticky top-0 z-50 border-b border-slate-200 bg-white text-[#071e46] shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-6">
        <Link href="/" aria-label="GA5 Tire and Battery Home" onClick={close} className="shrink-0">
          <Image
            src="/images/ga5-header-logo.png.png"
            alt="GA5 Tire & Battery Inc."
            width={1774}
            height={887}
            sizes="(min-width:1024px) 192px, (min-width:640px) 152px, 116px"
            className="h-auto w-[116px] object-contain sm:w-[152px] lg:w-[192px]"
            priority
          />
        </Link>
        <Link href="/shop/tires" onClick={close} className="hidden text-center md:block">
          <span className="block text-sm font-extrabold uppercase text-red-700">Free nationwide tire shipping</span>
          <span className="text-xs text-slate-600">On eligible tire orders</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-5">
          <a href={site.phoneHref} onClick={close} className="whitespace-nowrap text-center text-xs font-bold sm:text-base">
            {site.phone}
            <span className="block text-xs font-medium text-slate-600">Call or Text</span>
          </a>
          <div onClickCapture={close}><TireCartButton iconOnly /></div>
        </div>
      </div>
      <div className="bg-[#071e46] text-white">
        <div className="mx-auto flex max-w-7xl items-stretch justify-center text-sm font-bold">
          <Link href="/shop/tires#tire-search" onClick={close} className="flex flex-1 items-center justify-center px-1 py-3 text-xs sm:text-sm lg:hidden">
            Shop Tires
          </Link>
          <button
            type="button" ref={brandButton} aria-expanded={panel === "brands"}
            aria-controls="ga5-brand-list"
            onClick={() => setPanel(panel === "brands" ? null : "brands")}
            className="cursor-pointer bg-red-700 px-3 py-3 text-xs font-bold hover:bg-red-800 sm:px-5 sm:text-sm"
          >
            Shop Tires by Brand <span aria-hidden="true">{panel === "brands" ? "▴" : "▾"}</span>
          </button>
          <button
            type="button" ref={menuButton} aria-expanded={panel === "menu"}
            aria-controls="ga5-main-links"
            onClick={() => setPanel(panel === "menu" ? null : "menu")}
            className="flex-1 cursor-pointer px-1 py-3 text-xs sm:text-sm lg:hidden"
          >
            {panel === "menu" ? "Close" : "☰ Menu"}
          </button>
          <nav id="ga5-main-links" aria-label="Main"
            className={(panel === "menu" ? "flex" : "hidden") + " absolute inset-x-0 top-full max-h-[60dvh] flex-col overflow-auto bg-[#071e46] shadow-lg lg:static lg:flex lg:max-h-none lg:flex-row lg:flex-wrap lg:justify-center lg:shadow-none"}>
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={close}
                className="flex items-center px-4 py-3 hover:bg-white/15 lg:px-2 lg:text-xs xl:px-3 xl:text-sm">
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <nav id="ga5-brand-list" aria-label="Tire brands" hidden={panel !== "brands"}
        className="absolute inset-x-0 top-full max-h-[60dvh] overflow-auto bg-white shadow-lg">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-1 p-3 sm:grid-cols-3 lg:grid-cols-4">
          {brands.map(([name, slug]) => (
            <Link key={slug} href={"/shop/tires?brand=" + slug} onClick={close}
              className="rounded px-3 py-3 text-sm font-semibold hover:bg-slate-100 hover:text-red-700">
              {name}
            </Link>
          ))}
          <Link href="/shop/tires" onClick={close} className="px-3 py-3 text-sm font-bold text-red-700">
            All Tires →
          </Link>
        </div>
      </nav>
    </header>
  );
}
