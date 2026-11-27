import { CATS } from "@/lib/data";

export default function Ticker() {
  const words = CATS.flatMap((c) => c.range);
  return (
    <div aria-hidden className="overflow-hidden whitespace-nowrap bg-cherry text-[13px] uppercase tracking-[0.08em] text-sun">
      <div className="marquee inline-flex gap-7 py-2.5" style={{ ["--dur" as string]: "55s" }}>
        {[...words, ...words].map((w, i) => (
          <span key={i} className="after:ml-7 after:opacity-60 after:content-['✦']">{w}</span>
        ))}
      </div>
    </div>
  );
}
