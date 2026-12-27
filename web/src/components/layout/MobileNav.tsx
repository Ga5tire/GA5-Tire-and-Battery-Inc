"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { NavLinks } from "@/components/layout/NavLinks";

export function MobileNav() {
  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const desktop = matchMedia("(min-width: 1024px)");
    const close = () => menu.current?.close();
    desktop.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, []);

  return (
    <>
      <button type="button" aria-label="Toggle menu" aria-controls="mobile-menu" aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}
        className="flex size-11 items-center justify-center rounded-lg border border-primary/15 text-primary">
        <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M3 5h18M3 12h18M3 19h18" />
        </svg>
      </button>
      <dialog ref={menu} id="mobile-menu" aria-label="Main menu"
        className="m-auto max-h-[90dvh] w-[92vw] max-w-md overflow-y-auto overscroll-contain rounded-xl bg-white text-primary shadow-xl backdrop:bg-primary/60"
        onClick={event => {
          if (event.target === event.currentTarget || (event.target as Element).closest("a")) menu.current?.close();
        }}>
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between border-b-4 border-accent bg-primary px-4 py-1 text-white">
            <h2 className="text-2xl font-bold uppercase">Menu</h2>
            <button type="button" className="min-h-11 px-2 font-bold" onClick={() => menu.current?.close()}>Close ×</button>
          </div>
          <NavLinks className="flex flex-col divide-y divide-primary/10 px-4" linkClassName="flex min-h-12 items-center font-bold" />
          <a href={site.phoneHref} className="m-4 block rounded-md bg-accent p-3 text-center font-bold text-white">Call {site.phone}</a>
        </div>
      </dialog>
    </>
  );
}
