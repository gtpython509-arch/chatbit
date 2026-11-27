import { byId } from "@/lib/data";

const rows = [
  ["e08", "b04", "n07", "e07", "r02"],
  ["b10", "n10", "e06", "b02", "n02"],
];
const tones = ["bg-wall text-ink", "bg-cherry text-sun", "bg-ink text-paper"];

export default function QuoteWall() {
  return (
    <section aria-label="Captions from our reels" className="grid gap-4 overflow-hidden py-[72px] [mask:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      {rows.map((ids, r) => {
        const quotes = ids.map((id) => byId[id].quote);
        return (
          <div key={r} className={`marquee flex w-max gap-4 ${r ? "reverse" : ""}`} style={{ ["--dur" as string]: r ? "70s" : "60s" }}>
            {[...quotes, ...quotes].map((q, i) => (
              <blockquote key={i} className={`m-0 max-w-[380px] shrink-0 rounded-2xl px-6 py-5 font-serif text-xl italic leading-snug ${tones[(i + r) % 3]}`}>
                &ldquo;{q}&rdquo;
              </blockquote>
            ))}
          </div>
        );
      })}
    </section>
  );
}
