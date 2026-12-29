import Image from "next/image";
import Link from "next/link";
import { TireSearchWidget } from "@/components/sections/shop/TireSearchWidget";

export function HomeTireSearch() {
  return (
    <section className="w-full bg-[#10243d] pb-1 pt-3 text-white lg:py-10">

      {/* TIRE SHOPPING INTRODUCTION */}

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-10">

        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">

          <div>

            <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-400">
              Shop Tires Online
            </p>

            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
              Find the Right Tires for Your Vehicle
            </h2>

            <p className="hidden sm:block mt-4 text-base leading-relaxed text-white/90 lg:text-lg">
              Search by vehicle or tire size. Compare leading brands,
              current prices, available inventory and manufacturer rebates.
            </p>

            <div className="hidden lg:block mt-6 space-y-3 text-sm font-semibold sm:text-base">

              <p>✓ Shop leading tire brands</p>
              <p>✓ Free tire shipping to the lower 48 states on eligible orders</p>
              <p><Link className="underline" href="/installers">Find independent tire installers →</Link></p>
              <p>✓ Current manufacturer rebates and offers</p>

            </div>

          </div>

          {/* EXISTING TIRE PHOTOGRAPH */}

          <div className="hidden lg:block relative aspect-video overflow-hidden rounded-xl">

            <Image
              src="/images/ga5-tires.jpg"
              alt="Selection of automotive tires"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover object-center"
            />

          </div>

        </div>

      </div>

      {/* MAXIMUM-WIDTH TIREWEB SHOPPING AREA */}

      <div className="mt-4 w-full min-w-0 max-w-none lg:mt-12">

        <div className="w-full min-w-0 max-w-none bg-white text-[#10243d]">

          <TireSearchWidget />

        </div>

      </div>

    </section>
  );
}
