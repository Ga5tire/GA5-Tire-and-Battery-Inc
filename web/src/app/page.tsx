import { FeaturedTires } from "@/components/sections/FeaturedTires";
import Image from "next/image";
import Link from "next/link";
import { HeroSection } from "@/components/sections/HeroSection";
import { HomeBrandRow } from "@/components/sections/HomeBrandRow";
import { InstallerSearch } from "@/components/sections/InstallerSearch";

import { HomeTireSearch } from "@/components/sections/HomeTireSearch";

import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata = createPageMetadata({
  description: pageSeo.home.description,
  path: pageSeo.home.path,
});

export default function HomePage() {
  return (
    <>
      {/* EXISTING HOMEPAGE HERO */}

      <link rel="preconnect" href="https://tireflow.ezytire.com" />
      <link rel="preconnect" href="https://tireweb.tirelibrary.com" />
      <HeroSection />
      <FeaturedTires />
      <HomeTireSearch />
      <div id="brands" className="mx-auto max-w-7xl scroll-mt-36 py-6">
        <HomeBrandRow />
      </div>
      <section className="bg-primary px-5 py-5 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold uppercase">Pay over time with Affirm</h2>
            <p className="mt-1 text-sm">Look for Affirm at checkout on eligible purchases. Subject to approval. Terms apply.</p>
          </div>
          <Link href="/shop/tires#tire-search" className="rounded-md bg-white px-6 py-3 font-bold text-primary">Shop Tires →</Link>
        </div>
      </section>
      {/* BATTERY COUPON REDEMPTION BANNER */}

      <section className="bg-white px-4 py-5 sm:px-6 sm:py-8 lg:px-8">

        <div
          style={{
            backgroundColor: "#0B1F3A",
            color: "#FFFFFF",
            borderBottom: "5px solid #CF1235",
          }}
          className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl shadow-lg md:grid-cols-[1.4fr_1fr]"
        >

          <div className="flex flex-col justify-center p-6 sm:p-9">

            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-red-300">
              GA5 Special Offer
            </p>

            <h2 className="mt-3 text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
              Free Battery
              <span className="block text-red-400">
                Installation
              </span>
            </h2>

            <p className="mt-4 text-lg font-bold text-white">
              Received a coupon in the mail?
            </p>

            <p className="mt-2 max-w-xl text-base leading-relaxed text-white/90">
              Purchase a qualifying automotive battery
              from GA5 and receive free mobile battery
              installation in eligible Metro Detroit
              service areas.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <Link
                href="/shop/batteries#battery-request"
                style={{ backgroundColor: "#CF1235" }}
                className="inline-flex min-h-[54px] w-full items-center justify-center rounded-lg px-7 py-4 text-center text-base font-extrabold text-white transition hover:brightness-90 sm:w-auto"
              >
                Redeem My Coupon →
              </Link>

              <Link
                href="/availability"
                className="inline-flex min-h-[54px] w-full items-center justify-center rounded-lg border-2 border-white px-6 py-3 text-center text-sm font-bold text-white transition hover:bg-white/10 sm:w-auto"
              >
                Check Battery Coverage
              </Link>

            </div>

            <p className="mt-5 max-w-xl text-xs leading-relaxed text-white/80">
              Qualifying GA5 battery purchase required.
              $25 mobile service fee applies.
              Additional travel charges may apply outside
              the standard service area. Subject to vehicle
              compatibility and appointment availability.
            </p>

          </div>

          <div className="relative min-h-[210px] overflow-hidden sm:min-h-[280px] md:min-h-full">

            <Image
              src="/images/ga5-interstate.jpg"
              alt="Interstate automotive battery available through GA5 Tire and Battery"
              fill
              sizes="(max-width: 767px) 100vw, 45vw"
              className="object-cover"
            />

          </div>

        </div>

      </section>


      <InstallerSearch />
      {/* TIRE DEALS AND REBATES */}

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-10">

        <div className="my-5 flex flex-col gap-4 rounded-xl bg-accent px-5 py-6 text-white sm:flex-row sm:items-center sm:justify-between lg:mt-10 lg:px-8">

          <div>

            <h3 className="text-xl font-bold lg:text-2xl">
              Tire Deals &amp; Rebates
            </h3>

            <p className="mt-2 text-sm text-white/90 lg:text-base">
              Check qualifying tires, purchase dates and submission deadlines.
            </p>

          </div>

          <Link
            href="/deals"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-full bg-white px-7 py-3 text-base font-bold text-accent lg:min-h-[54px] lg:text-lg"
          >
            Rebates &amp; Special Offers
          </Link>

        </div>

      </div>

      <section className="mx-auto max-w-6xl px-5 py-6 text-primary">
        <h2 className="mb-3 text-3xl font-extrabold uppercase">Shopping questions</h2>
        {[
          ["Where can I find my tire size?", "Check the sticker inside the driver’s door. In tire search, choose By Size and enter the width, aspect ratio and rim diameter."],
          ["Can I have tires shipped to my home?", "Yes. Eligible tires ship free nationwide. Confirm delivery availability for your address at checkout."],
          ["Who installs my tires?", "You choose an independent installer and pay them directly. Call ahead to confirm they accept tires purchased online."],
        ].map(([question, answer]) => (
          <details key={question} className="border-b border-primary/15">
            <summary className="cursor-pointer py-4 font-bold">{question}</summary>
            <p className="pb-4">{answer}</p>
          </details>
        ))}
        <Link href="/faq" className="inline-block py-4 font-bold text-accent">View all FAQs →</Link>
      </section>
      {/* EMPLOYMENT AND INSTALLER OPPORTUNITIES */}

      <section className="bg-white px-4 py-8 sm:px-6 sm:py-12 lg:px-8">

        <div
          style={{
            backgroundColor: "#0B1F3A",
            color: "#FFFFFF",
          }}
          className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border-b-4 border-accent shadow-lg md:grid-cols-[1.2fr_1fr]"
        >

          {/* RECRUITMENT MESSAGE */}

          <div className="flex flex-col justify-center p-6 sm:p-9">

            <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-white/80">
              Independent Installer Recruitment
            </p>

            <div className="mt-3 h-1 w-14 rounded-full bg-accent" />

            <h2 className="mt-4 font-display text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
              Grow With GA5
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
              Run a tire shop or mobile installation business? Apply to join our future installer network.
            </p>

            <div className="mt-6">

              <Link
                href="/partners"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-accent px-6 py-3 text-center text-sm font-extrabold text-white transition hover:brightness-90 sm:w-auto"
              >
                Explore Installer Opportunities →
              </Link>

            </div>

          </div>

          {/* INSTALLER PHOTOGRAPH */}

          <div className="relative min-h-[200px] overflow-hidden sm:min-h-[260px]">

            <Image
              src="/images/partners-hero.png"
              alt="Automotive professionals discussing installation and business opportunities"
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover"
            />

          </div>

        </div>

      </section>

    </>
  );
}
