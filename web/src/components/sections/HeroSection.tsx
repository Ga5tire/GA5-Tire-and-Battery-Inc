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
        className="w-full md:absolute md:inset-0 md:-z-10 md:h-full md:object-cover md:object-right"
      />
      <div className="px-5 py-6 md:flex md:min-h-[32vw] md:items-center md:bg-gradient-to-r md:from-[#031631] md:via-[#031631]/65 md:to-transparent md:to-75% md:px-[6%] md:py-10">
        <div className="md:w-[52%]">
          <p className="text-xs font-bold uppercase tracking-[0.16em]">GA5 Tire &amp; Battery Inc.</p>
          <h1 className="mt-3 text-4xl font-extrabold uppercase leading-none lg:text-6xl xl:text-7xl">
            Shop Tires &amp;<br /> Batteries Online
          </h1>
          <p className="mt-4 max-w-md text-base lg:text-lg">Free nationwide shipping on eligible tires. Battery service in select Metro Detroit areas.</p>
          <div className="mt-6 flex gap-2 text-center text-sm font-bold sm:text-base">
            <Link href="/shop/tires" className="flex min-h-12 flex-1 items-center justify-center rounded-md bg-accent px-2 sm:max-w-48">Shop Tires</Link>
            <Link href="/shop/batteries" className="flex min-h-12 flex-1 items-center justify-center rounded-md border-2 border-white bg-primary px-2 sm:max-w-48">Shop Batteries</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
