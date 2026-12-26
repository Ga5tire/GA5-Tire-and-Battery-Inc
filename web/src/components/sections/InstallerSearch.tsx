import Link from "next/link";

export function InstallerSearch() {
  return (
    <section aria-labelledby="installer-heading" className="bg-gradient-to-br from-blue-100 via-sky-50 to-blue-200 px-5 py-12 text-[#0b2345]">
      <div className="mx-auto max-w-4xl text-center">
        <svg viewBox="0 0 340 80" aria-hidden="true" className="mx-auto mb-3 w-72 max-w-full">
          <path stroke="#b5cfea" strokeWidth="9" fill="none" d="M2 26H338M6 57H332M60 0L112 80M209 80L250 0M152 0V80" />
          <path stroke="#103764" strokeWidth="5" strokeDasharray="8 5" fill="none" d="M40 56H147Q157 56 157 46V36Q157 26 167 26H291" />
          <circle cx="40" cy="56" r="9" fill="#103764" />
          <path fill="#c31035" d="M291 32Q266 2 291 2Q316 2 291 32" />
          <circle cx="291" cy="13" r="5" fill="white" />
        </svg>
        <h2 id="installer-heading" className="text-3xl font-black italic sm:text-4xl">Need tire installation?</h2>
        <p className="mt-3 text-lg">Purchased your tires through GA5? Find an independent tire installer near you.</p>
        <div className="my-6 flex flex-col justify-center gap-3 sm:flex-row">
          {[
            ["Find local tire installers", "tire+installation+near+me"],
            ["Find mobile tire installers", "mobile+tire+installation+near+me"],
          ].map(([label, query]) => (
            <a key={query} href={`https://www.google.com/maps/search/?api=1&query=${query}`}
              target="_blank" rel="noopener noreferrer"
              className="rounded-lg bg-[#09234b] px-6 py-4 text-lg font-bold text-white hover:bg-[#bd1233] focus-visible:outline-2 focus-visible:outline-offset-4">
              {label} <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          ))}
        </div>
        <p className="mx-auto max-w-3xl text-base leading-7">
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

