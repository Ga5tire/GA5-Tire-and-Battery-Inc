/**
 * Featured tire brands displayed on the homepage.
 * Product availability is based on live TireWeb inventory.
 * tireWebId is the TireWeb brand filter value for this store.
 */
/**
 * Yokohama needs no approval, but only sells through shops whose main business is installing tires.
 * Set cleared to true once the manufacturer approves GA5 to sell the brand online,
 * and have TireWeb show it in the store at the same time.
 */
const brands = [
  { name: "Michelin", slug: "michelin", tireWebId: 3, cleared: false, logo: "/images/brands/michelin.png" },
  { name: "Goodyear", slug: "goodyear", tireWebId: 6, cleared: false, logo: "/images/brands/goodyear.png" },
  { name: "Bridgestone", slug: "bridgestone", tireWebId: 1, cleared: false, logo: "/images/brands/bridgestone.png" },
  { name: "Continental", slug: "continental", tireWebId: 11, cleared: false, logo: "/images/brands/continental.png" },
  { name: "Pirelli", slug: "pirelli", tireWebId: 9, cleared: false, logo: "/images/brands/pirelli.png" },
  { name: "Cooper", slug: "cooper", tireWebId: 37, cleared: false, logo: "/images/brands/cooper.png" },
  { name: "Hankook", slug: "hankook", tireWebId: 8, cleared: false, logo: "/images/brands/hankook.png" },
  { name: "Kumho", slug: "kumho", tireWebId: 20, cleared: true, logo: "/images/brands/kumho.png" },
  { name: "Nokian", slug: "nokian", tireWebId: 13, cleared: true, logo: "/images/brands/nokian.png" },
  { name: "Yokohama", slug: "yokohama", tireWebId: 21, cleared: false, logo: "/images/brands/yokohama.png" },
  { name: "General Tire", slug: "general", tireWebId: 10, cleared: false, logo: "/images/brands/general.png" },
  { name: "Falken", slug: "falken", tireWebId: 25, cleared: false, logo: "/images/brands/falken.png" },
  { name: "Dunlop", slug: "dunlop", tireWebId: 7, cleared: false, logo: "/images/brands/dunlop.png" },
] as const;

export const stockedBrands = brands.filter((brand) => brand.cleared);

export type StockedBrand = (typeof stockedBrands)[number];

/** Returns the homepage brand for a shop URL slug, if it is one we advertise. */
export function findStockedBrand(slug: string | undefined): StockedBrand | undefined {
  const normalized = slug?.trim().toLowerCase();
  if (!normalized) return undefined;
  return stockedBrands.find((brand) => brand.slug === normalized);
}
