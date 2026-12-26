import Link from "next/link";
import { InstallerSearch } from "@/components/sections/InstallerSearch";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Find an independent tire installer",
  description: "Search Google Maps for tire shops or mobile tire installers. Contact the provider directly for pricing and booking.",
  path: "/installers",
});

export default function InstallersPage() {
  return (
    <>
      <h1 className="sr-only">Independent tire installer search</h1>
      <InstallerSearch />
      <p className="px-5 py-8 text-center">Run a tire shop or mobile installation business? <Link href="/partners" className="font-bold underline">Explore installer opportunities</Link></p>
    </>
  );
}
