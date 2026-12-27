"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { TireCartButton } from "@/components/layout/TireCartButton";

const item = "flex min-h-14 flex-col items-center justify-center gap-1 text-xs font-bold";
const icons = {
  Menu: "M3 5h18M3 12h18M3 19h18",
  Tires: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v3m10 7h-3M12 22v-3M2 12h3",
  Batteries: "M2 7h20v13H2zM5 7V4h4v3m6 0V4h4v3M5 13h4m6 0h4m-2-2v4",
  Call: "M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z",
};
function Icon({ name }: { name: keyof typeof icons }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={icons[name]} /></svg>;
}

export function MobileActionBar() {
  const path = usePathname();
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const update = () => setShowTop(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <nav aria-label="Quick actions" className="ga5-dock fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-primary/15 bg-white text-primary shadow-[0_-3px_14px_#071a301a] lg:hidden">
      <button type="button" className={item} aria-controls="mobile-menu" aria-haspopup="dialog"
        onClick={() => (document.getElementById("mobile-menu") as HTMLDialogElement)?.showModal()}>
        <Icon name="Menu" />Menu
      </button>
      {(["Tires", "Batteries"] as const).map(name => {
        const href = "/shop/" + name.toLowerCase();
        return <Link key={name} href={href} prefetch={false} aria-current={path === href ? "page" : undefined}
          className={item + " aria-[current=page]:text-accent"}>
          <Icon name={name} />{name}
        </Link>;
      })}
      <TireCartButton dock iconOnly />
      <a href={site.phoneHref} className={item}><Icon name="Call" />Call</a>
      {showTop && <button type="button" aria-label="Back to top"
        className="absolute bottom-full right-3 mb-3 flex size-11 items-center justify-center rounded-full border-2 border-white bg-primary text-2xl text-white shadow-lg"
        onClick={() => { window.scrollTo(0, 0); document.querySelector<HTMLButtonElement>("header button[aria-controls='mobile-menu']")?.focus({preventScroll:true}); }}>↑</button>}
    </nav>
  );
}
