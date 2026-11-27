"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionHead } from "./SectionHead";

const steps = [
  { n: "01", t: "Heart what you love", d: "Tap ♥ on any jhumka, kangan or ring. It goes into your Dila-Do list and stays on this device." },
  { n: "02", t: "Send the hint", d: "We write the message for you. Send it on WhatsApp to whoever should be buying." },
  { n: "03", t: "Order from us", d: "Message Nailtastic with your list in one tap. We'll confirm price, stock and delivery." },
];

type Msg = { me: boolean; body: React.ReactNode; time: string };
const chat: Msg[] = [
  {
    me: true,
    time: "9:41",
    body: (
      <>
        Sir jee 🥺 kuch acha karne ka dil kare to ye dila dena ❤️
        <span className="mt-2 grid grid-cols-2 gap-1.5">
          <img src="/img/e08.webp" alt="" className="aspect-square rounded-md object-cover" />
          <img src="/img/b07.webp" alt="" className="aspect-square rounded-md object-cover" />
        </span>
        <span className="mt-1.5 block text-[12px] opacity-70">• Kashmiri Jhumkas<br />• Mirror-work Karay</span>
      </>
    ),
  },
  { me: false, time: "9:43", body: "Phir se? 🙄" },
  { me: true, time: "9:43", body: "Princess day bhi guzar gaya 😔💔" },
  { me: false, time: "9:44", body: "Acha theek hai, order kar do ❤️" },
];

function Typing() {
  return (
    <span className="flex gap-1 py-1">
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="size-1.5 rounded-full bg-ink/50" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }} />
      ))}
    </span>
  );
}

function Phone() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = 300;
    chat.forEach((_, i) => {
      timers.push(setTimeout(() => setTyping(true), t));
      t += i === 0 ? 900 : 1100;
      timers.push(setTimeout(() => { setTyping(false); setShown(i + 1); }, t));
      t += 500;
    });
    return () => timers.forEach(clearTimeout);
  }, [inView]);

  const next = chat[shown];
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotate: 4 }}
      whileInView={{ opacity: 1, y: 0, rotate: -2 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
      className="mx-auto w-full max-w-[330px] rounded-[42px] border-[10px] border-[#0d0a08] bg-[#0d0a08] shadow-[0_40px_80px_-20px_rgb(0_0_0/0.7)]"
    >
      <div className="overflow-hidden rounded-[32px] bg-[#efe6da]">
        <div className="flex items-center gap-3 bg-[#1f2c33] px-4 pb-3 pt-6 text-white">
          <span className="grid size-9 place-items-center rounded-full bg-sun text-sm font-bold text-ink">S</span>
          <span className="leading-tight">
            <b className="block text-sm">Sir jee ❤️</b>
            <small className="text-[11px] opacity-70">{typing ? "typing…" : "online"}</small>
          </span>
        </div>
        <div className="flex h-[430px] flex-col justify-end gap-2 p-3" style={{ backgroundImage: "radial-gradient(rgb(0 0 0 / 0.05) 1px, transparent 1px)", backgroundSize: "14px 14px" }}>
          <AnimatePresence initial={false}>
            {chat.slice(0, shown).map((m, i) => (
              <motion.div
                key={i}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                className={`max-w-[80%] rounded-xl px-3 py-2 text-[13.5px] leading-snug text-ink shadow-sm ${
                  m.me ? "self-end rounded-tr-sm bg-whatsapp" : "self-start rounded-tl-sm bg-white"
                } ${m.me ? "origin-bottom-right" : "origin-bottom-left"}`}
              >
                {m.body}
                <small className="mt-0.5 block text-right text-[10px] opacity-50">{m.time}{m.me && " ✓✓"}</small>
              </motion.div>
            ))}
            {typing && next && (
              <motion.div
                key="typing"
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={`rounded-xl px-3 py-2 shadow-sm ${next.me ? "self-end bg-whatsapp" : "self-start bg-white"}`}
              >
                <Typing />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default function HowItWorks() {
  return (
    <section id="how" className="curtain relative isolate overflow-hidden py-[clamp(64px,9vw,112px)] text-paper">
      <div aria-hidden className="blinds pointer-events-none absolute -inset-[20%] -z-10 opacity-25" />
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHead
          dark
          eyebrow="How it works"
          title={<>Three steps to <em className="text-sun">&ldquo;dila do&rdquo;</em></>}
          text="Buying it for yourself? Skip step two and order straight from us."
        />
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_380px]">
          <div className="grid gap-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
                className="grid grid-cols-[auto_1fr] gap-6 rounded-2xl border border-sun/15 bg-white/[0.03] p-6 transition-colors hover:border-sun/40 sm:p-7"
              >
                <span className="font-serif text-5xl italic leading-none text-sun">{s.n}</span>
                <span>
                  <span className="mb-1.5 block font-serif text-2xl">{s.t}</span>
                  <span className="block text-[15px] text-paper/70">{s.d}</span>
                </span>
              </motion.div>
            ))}
          </div>
          <Phone />
        </div>
      </div>
    </section>
  );
}
