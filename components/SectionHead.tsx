"use client";

import { motion } from "motion/react";

export function SectionHead({
  eyebrow, title, text, dark = false,
}: { eyebrow: string; title: React.ReactNode; text?: string; dark?: boolean }) {
  return (
    <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <span className={`text-xs font-bold uppercase tracking-[0.18em] ${dark ? "text-sun" : "text-gold"}`}>{eyebrow}</span>
        <h2 className="mt-2.5 font-serif text-[clamp(34px,4.6vw,60px)] font-light leading-none tracking-[-0.025em] [&_em]:italic">
          {title}
        </h2>
      </motion.div>
      {text && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`m-0 max-w-[44ch] ${dark ? "text-paper/70" : "text-muted"}`}
        >
          {text}
        </motion.p>
      )}
    </div>
  );
}
