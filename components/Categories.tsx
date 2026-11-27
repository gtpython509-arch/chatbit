"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { CATS, countIn, type Category } from "@/lib/data";
import { useStore } from "./Store";
import { scrollToId } from "./SmoothScroll";
import { SectionHead } from "./SectionHead";

function Tile({ c, i }: { c: Category; i: number }) {
  const { setFilter } = useStore();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 200, damping: 20 });
  const ix = useTransform(mx, [0, 1], ["4%", "-4%"]);
  const iy = useTransform(my, [0, 1], ["4%", "-4%"]);
  const glare = useTransform([mx, my] as never, ([x, y]: number[]) =>
    `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgb(245 211 145 / 0.35), transparent 55%)`);
  const n = countIn(c.id);

  return (
    <motion.button
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      onClick={() => {
        setFilter(c.id);
        scrollToId("shop");
      }}
      className="group relative isolate aspect-[3/4] overflow-hidden rounded-2xl bg-curtain text-left text-paper shadow-[0_20px_40px_-20px_rgb(0_0_0/0.5)]"
    >
      <motion.img
        src={`/img/${c.cover}.webp`}
        alt=""
        loading="lazy"
        style={{ x: ix, y: iy }}
        className="absolute -inset-[5%] -z-20 h-[110%] w-[110%] max-w-none object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/5 via-transparent to-ink/90" />
      <motion.div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100" style={{ background: glare }} />
      <span className="absolute left-4 top-3.5 font-serif text-[15px] italic text-sun">0{i + 1}</span>
      <span className="ur absolute right-4 top-1.5 text-[15px] text-sun/90">{c.ur}</span>
      <span className="absolute inset-x-4 bottom-4 block">
        <span className="mb-1.5 block font-serif text-[clamp(20px,2vw,26px)] leading-[1.05]">{c.name}</span>
        <span className="block text-[12.5px] opacity-75">{c.range.slice(0, 3).join(" · ")}</span>
        <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.12em] text-sun">
          {n} piece{n === 1 ? "" : "s"} <span className="transition group-hover:translate-x-1">→</span>
        </span>
      </span>
    </motion.button>
  );
}

export default function Categories() {
  return (
    <section id="categories" className="py-[clamp(64px,9vw,112px)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHead
          eyebrow="Eight drawers"
          title={<>Open the <em className="text-cherry">jewellery box</em></>}
          text="From everyday stainless steel to mehndi-night kalere. Tap a drawer to see what's inside."
        />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {CATS.map((c, i) => <Tile key={c.id} c={c} i={i} />)}
        </div>
      </div>
    </section>
  );
}
