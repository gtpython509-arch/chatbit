"use client";

import { motion } from "motion/react";
import { CATS, CONFIG, orderText } from "@/lib/data";
import { useStore } from "./Store";
import { scrollToId } from "./SmoothScroll";

export default function Footer() {
  const { setFilter, order, list } = useStore();
  return (
    <footer className="relative overflow-hidden bg-ink pb-10 pt-20 text-paper/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-14 font-serif text-[clamp(44px,10vw,150px)] font-light italic leading-[0.9] tracking-[-0.04em] text-paper"
        >
          Sir jee, <span className="text-sun">ye dila do.</span>
        </motion.p>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <b className="font-serif text-4xl font-medium italic text-paper">Nailtastic</b>
            <p className="mt-3 max-w-[36ch]">Jewellery, accessories and nails for every occasion. Most of it was hinted at first.</p>
          </div>
          <div>
            <h5 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-sun">Shop</h5>
            <ul className="grid gap-2">
              {CATS.map((c) => (
                <li key={c.id}>
                  <button className="transition hover:text-sun" onClick={() => { setFilter(c.id); scrollToId("shop"); }}>{c.name}</button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-sun">Say hi</h5>
            <ul className="grid gap-2">
              <li><a className="transition hover:text-sun" href={`https://www.instagram.com/${CONFIG.instagram}/`} target="_blank" rel="noopener">Instagram @{CONFIG.instagram}</a></li>
              <li><button className="transition hover:text-sun" onClick={() => order(orderText(list))}>Order on WhatsApp / DM</button></li>
              <li><a className="transition hover:text-sun" href="#how">How the Dila-Do list works</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-2 border-t border-paper/10 pt-5 text-[13px] opacity-60">
          <span>© {new Date().getFullYear()} Nailtastic.pk</span>
          <span className="ur leading-snug">سر جی، یہ دلا دو</span>
        </div>
      </div>
    </footer>
  );
}
