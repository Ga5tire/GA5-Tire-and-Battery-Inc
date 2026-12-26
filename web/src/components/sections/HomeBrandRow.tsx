import Image from "next/image";
import Link from "next/link";
import { stockedBrands } from "@/content/brands";

export function HomeBrandRow() {
  return (
    <div className="flex flex-col gap-4 px-4 text-center">
      <p className="shrink-0 text-2xl sm:text-3xl font-black uppercase tracking-wide text-primary">Shop Tires by Brand</p>
      <ul className="flex overflow-x-auto snap-x gap-3 p-2 sm:flex-wrap sm:justify-center">
        {stockedBrands.map((brand) => (
          <li key={brand.name}>
            <Link
              href={`/shop/tires?brand=${brand.slug}`}
              aria-label={`Shop ${brand.name} tires`}
              className="flex snap-start h-[72px] w-40 justify-center items-center shadow-sm transition hover:shadow-lg hover:border-accent rounded-lg border border-primary/10 bg-white px-3"
            >
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                width={250}
                height={57}
                className="h-12 w-full max-w-36 object-contain"
              />
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/shop/tires" className="shrink-0 self-center text-lg font-bold text-accent hover:underline lg:self-center">
        Explore All Tire Brands
      </Link>
    </div>
  );
}

