const ITEMS = [
  "Women's Abaya",
  "Men's Jalamia",
  "Prayer Mats",
  "Made to measure",
  "Hand embroidery",
  "Nationwide delivery",
  "Pay on delivery",
  "Sewn in Kano",
];

export default function Marquee({ reverse = false }: { reverse?: boolean }) {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee relative overflow-hidden border-y border-gold/25 bg-pine py-4 text-ivory">
      <div
        className={`marquee-track ${reverse ? "reverse" : ""}`}
        style={{ ["--marquee-duration" as string]: "46s" }}
      >
        {row.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center">
            <span className="whitespace-nowrap px-6 font-display text-sm uppercase tracking-[0.34em] md:text-base">
              {item}
            </span>
            <svg width="10" height="10" viewBox="0 0 10 10" className="text-gold" aria-hidden>
              <path d="M5 0 6.4 3.6 10 5 6.4 6.4 5 10 3.6 6.4 0 5l3.6-1.4z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-pine to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-pine to-transparent" />
    </div>
  );
}
