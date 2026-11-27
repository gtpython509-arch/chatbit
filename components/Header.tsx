"use client";

import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { useStore } from "./Store";
import Heart from "./Heart";
import { CONFIG } from "@/lib/data";

export default function Header() {
  const { list, setDrawer, bump } = useStore();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <a href="#top" className="flex items-baseline gap-2.5" aria-label="Nailtastic home">
          <b className="font-serif text-[28px] font-medium italic tracking-tight">Nailtastic</b>
          <span className="ur text-[15px] leading-none text-gold">سر جی</span>
        </a>
        <nav className="hidden gap-7 text-sm font-medium md:flex" aria-label="Main">
          {[["Categories", "#categories"], ["Shop", "#shop"], ["How it works", "#how"]].map(([l, h]) => (
            <a key={h} href={h} className="opacity-75 transition hover:opacity-100">{l}</a>
          ))}
          <a href={`https://www.instagram.com/${CONFIG.instagram}/`} target="_blank" rel="noopener" className="opacity-75 transition hover:opacity-100">
            Instagram
          </a>
        </nav>
        <motion.button
          key={bump}
          initial={bump ? { scale: 1 } : false}
          animate={bump ? { scale: [1, 1.12, 1] } : undefined}
          transition={{ duration: 0.45 }}
          onClick={() => setDrawer(true)}
          className="inline-flex items-center gap-2.5 rounded-full bg-ink py-2 pl-3.5 pr-2 text-sm font-semibold text-paper"
          aria-label={`Open your Dila-Do list, ${list.length} items`}
        >
          <Heart className="size-4" />
          <span className="hidden sm:inline">Dila-Do list</span>
          <span className="relative grid h-6 min-w-6 place-items-center overflow-hidden rounded-full bg-sun px-1.5 text-xs text-ink">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={list.length} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }}>
                {list.length}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.button>
      </div>
      <motion.div className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-gold via-sun to-cherry" style={{ scaleX: progress }} />
    </header>
  );
}
