import Image from "next/image";
import Link from "next/link";
import { stockedBrands } from "@/content/brands";

export function HomeBrandRow() {
  return (
    <div className="flex flex-col gap-3 border-t border-primary/10 px-4 py-3 lg:flex-row lg:items-center">
      <p className="shrink-0 text-xl font-black uppercase tracking-wide text-primary">Shop by Brand</p>
      <ul className="grid min-w-0 flex-1 grid-cols-3 items-center gap-2 sm:grid-cols-5 lg:flex lg:flex-wrap">
        {stockedBrands.map((brand) => (
          <li key={brand.name}>
            <Link
              prefetch={false}
              href={`/shop/tires?brand=${brand.slug}`}
              aria-label={`Shop ${brand.name} tires`}
              className="flex h-12 items-center justify-center rounded-lg border border-primary/10 bg-white px-1 lg:px-3"
            >
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                width={250}
                height={57}
                className="h-7 w-full max-w-24 object-contain"
              />
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/shop/tires" className="inline-flex min-h-11 items-center shrink-0 self-start text-sm font-bold text-accent hover:underline lg:self-center">
        Explore All Tire Brands
      </Link>
    </div>
  );
}
