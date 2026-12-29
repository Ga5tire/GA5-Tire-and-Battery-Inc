"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

// Affirm is switched off in the TireWeb checkout. Change this to true once it works there again.
const AFFIRM_AT_CHECKOUT: boolean = false;

// The homepage has its own placement directly below the brand list.
export function AffirmBanner({ home = false }: { home?: boolean }) {
  const path = usePathname();
  if (!AFFIRM_AT_CHECKOUT || home !== (path === "/")) return null;

  return (
    <aside aria-label="Affirm payment options" className="border-t-4 border-accent bg-primary px-4 py-6 text-white md:py-9">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 md:flex-row md:justify-center md:gap-12">
        <a href="https://www.affirm.com/how-it-works" target="_blank" rel="noopener noreferrer"
          className="block w-full max-w-[336px] shrink-0 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white">
          <Image src="/images/affirm-us-336x280.png" alt="Affirm. Buy now, pay over time. Make monthly payments with no late fees. Learn more (opens a new tab)."
            width={336} height={280} unoptimized className="block h-auto w-full" />
        </a>
        <div className="max-w-md text-center md:text-left">
          <h2 className="text-2xl font-extrabold uppercase leading-tight md:text-4xl">Choose Affirm at checkout</h2>
          <p className="mt-2 text-base">If Affirm is available for your order, select it at checkout to review your payment options. No coupon code needed.</p>
          <p className="mt-3 text-sm leading-relaxed text-white/90">
            Financing is subject to eligibility and approval by{" "}
            <a className="font-semibold underline underline-offset-2" href="https://www.affirm.com/lenders" target="_blank" rel="noopener noreferrer">Affirm’s lending partners</a>.
            Options vary by purchase amount. Interest may apply, and a down payment may be required.
          </p>
        </div>
      </div>
    </aside>
  );
}
