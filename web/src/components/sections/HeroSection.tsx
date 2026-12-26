import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-sky-50 text-[#09234b]">
      <Image src="/images/daytime-drive.webp" alt="" width={2172} height={724} priority sizes="100vw"
        className="w-full object-cover object-right max-md:h-44 md:absolute md:inset-0 md:-z-10 md:h-full" />
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-white via-white/75 to-transparent md:block" />
      <div className="mx-auto flex max-w-screen-2xl items-center px-6 py-7 md:min-h-[min(33vw,620px)] md:px-[5%]">
        <div>
          <h1 className="text-4xl font-black italic leading-tight tracking-tight md:text-[clamp(2rem,4vw,4.5rem)]">
            Find your tires.<br /><span className="text-[#be1231]">Power your ride.</span>
          </h1>
          <div className="mt-6 flex flex-col gap-3 text-center font-bold sm:flex-row md:flex-col lg:flex-row">
            <Link className="rounded-lg bg-[#be1231] px-5 py-3 text-white" href="/shop/tires">Shop Tires →</Link>
            <Link className="rounded-lg border-2 bg-white px-5 py-3" href="/shop/batteries#battery-request">Request a Battery →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
