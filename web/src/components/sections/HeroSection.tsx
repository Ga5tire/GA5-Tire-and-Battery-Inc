import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative isolate bg-[#031631] text-white">
      <Image
        src="/images/ga5-detroit.jpg"
        alt="Detroit skyline with a tire and Interstate battery beside the freeway"
        width={1179}
        height={381}
        priority
        unoptimized
        className="absolute inset-0 -z-10 h-full w-full object-cover object-right"
      />
      <div className="flex min-h-[32.32vw] items-center bg-gradient-to-r from-[#031631]/95 via-[#031631]/65 to-transparent to-75% px-[clamp(12px,2vw,36px)] py-4 text-left sm:py-6 lg:py-8">
        <div className="w-[46%] sm:w-[50%]">
          <p className="hidden sm:block text-xs font-bold uppercase tracking-[0.16em]">GA5 Tire &amp; Battery Inc.</p>
          <h1 className="text-[clamp(1.25rem,5.6vw,3rem)] sm:mt-3 font-extrabold uppercase leading-none lg:text-6xl xl:text-7xl">
            Skip the Shop.<br /> Order Online.
          </h1>
          <p className="mt-2 max-w-md text-[13px] leading-snug sm:mt-4 sm:text-base lg:text-lg">Shop tires and batteries from the comfort of your home. We’ll take it from there.</p>
          <div className="mt-3 flex max-w-40 flex-col gap-2 text-center text-sm font-bold sm:mt-6 sm:max-w-none sm:flex-row md:text-base">
            <Link href="/shop/tires" className="flex min-h-11 sm:min-h-12 sm:flex-1 items-center justify-center rounded-md bg-accent px-2 sm:max-w-48">Shop Tires</Link>
            <Link href="/shop/batteries" className="flex min-h-11 sm:min-h-12 sm:flex-1 items-center justify-center rounded-md border-2 border-white bg-primary px-2 sm:max-w-48">Shop Batteries</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
