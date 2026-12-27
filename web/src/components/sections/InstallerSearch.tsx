import Link from "next/link";

export function InstallerSearch() {
  return (
    <section aria-labelledby="installer-heading" className="border-t-4 border-accent bg-primary px-5 py-12 text-white">
      <div className="mx-auto max-w-4xl text-center">
        <h2 id="installer-heading" className="text-3xl font-black italic sm:text-4xl">Need tire installation?</h2>
        <p className="mt-3 text-lg">Purchased your tires through GA5? Find an independent tire installer near you.</p>
        <div className="my-6 flex flex-col justify-center gap-3 sm:flex-row">
          {[
            ["Find local tire installers", "tire+installation+near+me"],
            ["Find mobile tire installers", "mobile+tire+installation+near+me"],
          ].map(([label, query]) => (
            <a key={query} href={`https://www.google.com/maps/search/?api=1&query=${query}`}
              target="_blank" rel="noopener noreferrer"
              className="rounded-lg bg-accent px-6 py-4 font-bold text-white hover:bg-[#bd1233] focus-visible:outline-2 focus-visible:outline-offset-4">
              {label} <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          ))}
        </div>
        <p className="mx-auto max-w-3xl text-sm leading-6">
          GA5 Tire &amp; Battery does not currently provide or schedule tire installation.
          Google Maps provides the search results. GA5 does not screen or endorse these businesses.
          Independent providers set their own prices, availability and service policies.
          Before booking, call the installer directly to confirm they accept customer-supplied tires.
        </p>
        <p className="mt-5 font-semibold">
          Need a battery installed? <Link className="underline" href="/shop/batteries#battery-request">Request battery installation through GA5</Link>.
        </p>
      </div>
    </section>
  );
}
