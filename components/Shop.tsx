"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CATS, CONFIG, PRODUCTS, catOf, countIn, priceText, type Product } from "@/lib/data";
import { useStore } from "./Store";
import { SectionHead } from "./SectionHead";
import Heart from "./Heart";

export function HeartButton({ id, className = "" }: { id: string; className?: string }) {
  const { has, toggle } = useStore();
  const on = has(id);
  const [burst, setBurst] = useState(0);
  return (
    <motion.button
      whileTap={{ scale: 0.82 }}
      onClick={(e) => {
        e.stopPropagation();
        if (!on) setBurst((b) => b + 1);
        toggle(id);
      }}
      aria-pressed={on}
      aria-label={`${on ? "Remove from" : "Add to"} Dila-Do list`}
      className={`relative grid size-11 place-items-center rounded-full shadow-[0_6px_18px_rgb(0_0_0/0.25)] transition-colors ${
        on ? "bg-cherry text-sun" : "bg-paper/95 text-cherry"
      } ${className}`}
    >
      <Heart className="size-5" filled={on} />
      <AnimatePresence>
        {burst > 0 && (
          <motion.span key={burst} className="pointer-events-none absolute inset-0" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.9 }}>
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return (
                <motion.span
                  key={i}
                  className="absolute left-1/2 top-1/2 text-[11px] text-cherry-2"
                  initial={{ x: "-50%", y: "-50%", scale: 0.4 }}
                  animate={{ x: `calc(-50% + ${Math.cos(a) * 34}px)`, y: `calc(-50% + ${Math.sin(a) * 34}px)`, scale: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  ♥
                </motion.span>
              );
            })}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

function Card({ p, i, showBadge }: { p: Product; i: number; showBadge: boolean }) {
  const { setOpenProduct } = useStore();
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      transition={{ duration: 0.55, delay: Math.min(i, 10) * 0.04, ease: [0.2, 0.7, 0.2, 1] }}
      className="flex flex-col"
    >
      <div className="relative">
        <button
          onClick={() => setOpenProduct(p.id)}
          className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-curtain-2"
          aria-label={`View ${p.name}`}
        >
          <motion.img
            layoutId={`img-${p.id}`}
            src={`/img/${p.id}.webp`}
            alt={p.name}
            loading="lazy"
            width={720}
            height={900}
            className="h-full w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-3 text-left font-serif text-sm italic text-paper opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            View piece →
          </span>
          {showBadge && (
            <span className="absolute left-2.5 top-2.5 rounded-full bg-paper/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
              {catOf(p.cat).short}
            </span>
          )}
        </button>
        <HeartButton id={p.id} className="absolute bottom-2.5 right-2.5" />
      </div>
      <h3 className="mb-1 mt-3 font-serif text-base font-[450] leading-tight tracking-tight sm:text-lg">{p.name}</h3>
      {p.quote && <q className="line-clamp-2 font-serif text-[13px] italic leading-snug text-muted sm:text-sm">{p.quote}</q>}
      <div className="mt-2 flex items-center justify-between text-[13px]">
        <span className={p.price == null ? "font-semibold text-gold" : "font-bold"}>{priceText(p)}</span>
        <button onClick={() => setOpenProduct(p.id)} className="font-semibold underline underline-offset-[3px]">Details</button>
      </div>
    </motion.article>
  );
}

export default function Shop() {
  const { filter, setFilter } = useStore();
  const items = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === filter);
  const c = filter === "all" ? null : catOf(filter);
  const chips = [{ id: "all" as const, name: "Everything", n: PRODUCTS.length }, ...CATS.map((x) => ({ id: x.id, name: x.name, n: countIn(x.id) }))];

  return (
    <section id="shop" className="relative bg-wall py-[clamp(64px,9vw,112px)]">
      <div aria-hidden className="wall-stripes pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHead
          eyebrow="The collection"
          title={<>Everything you&apos;ve been <em className="text-cherry">hinting</em> about</>}
          text="Every piece below comes with the caption from its reel. Tap the heart to add it to your list."
        />
        <div className="sticky top-16 z-20 -mx-4 mb-6 border-b border-ink/10 bg-wall/95 px-4 py-3.5 backdrop-blur sm:mx-0 sm:px-0">
          <div className="no-scrollbar flex gap-2 overflow-x-auto" role="toolbar" aria-label="Filter by category">
            {chips.map((ch) => {
              const on = filter === ch.id;
              return (
                <button
                  key={ch.id}
                  onClick={() => setFilter(ch.id)}
                  aria-pressed={on}
                  className={`relative shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    on ? "border-ink text-paper" : "border-ink/15 bg-white/50 hover:border-ink/40"
                  }`}
                >
                  {on && <motion.span layoutId="chip" className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                  <span className="relative">{ch.name}<sup className="ml-1 text-[11px] opacity-60">{ch.n}</sup></span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {c && (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 grid grid-cols-[1fr_auto] items-end gap-x-6 gap-y-3"
            >
              <h3 className="m-0 font-serif text-[clamp(26px,3vw,36px)] font-normal tracking-tight">{c.name}</h3>
              <p className="ur m-0 text-xl text-gold">{c.ur}</p>
              <div className="col-span-2 flex flex-wrap items-center gap-1.5 text-[13px] text-muted">
                Also in this drawer:
                {c.range.map((r) => (
                  <span key={r} className="rounded-full border border-dashed border-ink/30 px-2.5 py-1">{r}</span>
                ))}
                <a href={`https://ig.me/m/${CONFIG.instagram}`} target="_blank" rel="noopener" className="ml-1 font-semibold text-ink">
                  Ask us for photos →
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div layout className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-y-7">
          <AnimatePresence mode="popLayout">
            {items.map((p, i) => <Card key={p.id} p={p} i={i} showBadge={filter === "all"} />)}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
