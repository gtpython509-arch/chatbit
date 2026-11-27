"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

const JewelScene = dynamic(() => import("./three/JewelScene"), { ssr: false });

const line1 = "kuch acha karne ka dil kare…".split(" ");
const line2 = "to ye dila dena.".split(" ");

function Words({ words, delay, className = "" }: { words: string[]; delay: number; className?: string }) {
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${className}`}
            initial={{ y: "110%", rotate: 4 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.07, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    const t = setTimeout(() => setReady(true), 150);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  return (
    <section ref={ref} className="curtain relative isolate overflow-hidden text-paper">
      <div aria-hidden className="blinds pointer-events-none absolute -inset-[20%] -z-10 opacity-50" />
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-[5]"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 1.6 }}
      >
        <JewelScene active={active} />
      </motion.div>

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="mx-auto flex min-h-[calc(100svh-104px)] max-w-7xl flex-col justify-end px-4 pb-14 pt-[52svh] sm:px-8 md:min-h-[min(88vh,800px)] md:justify-center md:pt-14"
      >
        <div className="max-w-[640px]">
          <motion.p
            className="ur m-0 text-left text-[clamp(34px,5vw,58px)] leading-[1.6] text-sun"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.1 }}
          >
            سر جی
          </motion.p>
          <h1 className="mb-6 mt-1 font-serif text-[clamp(40px,6.4vw,86px)] font-light leading-[0.98] tracking-[-0.03em]">
            <Words words={line1} delay={0.25} />
            <br className="hidden sm:block" />
            <Words words={line2} delay={0.6} className="italic text-sun" />
          </h1>
          <motion.p
            className="mb-8 max-w-[46ch] text-[clamp(16px,1.4vw,18px)] text-paper/75"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            Kashmiri jhumkas, churiyan, ring stacks, little pendants and press-on nails. Pick what you love, add it to
            your Dila-Do list, and send the hint on WhatsApp.
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.15 }}
          >
            <a href="#shop" className="group inline-flex items-center gap-2 rounded-full bg-sun px-6 py-3.5 font-semibold text-ink transition hover:-translate-y-0.5">
              Shop the collection <span className="transition group-hover:translate-x-1">→</span>
            </a>
            <a href="#how" className="inline-flex items-center rounded-full border border-paper/35 px-6 py-3.5 font-semibold transition hover:-translate-y-0.5 hover:border-paper/70">
              What&apos;s a Dila-Do list?
            </a>
          </motion.div>
        </div>
      </motion.div>

    </section>
  );
}
