"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { byId, catOf, CONFIG, hintText, orderText, priceText } from "@/lib/data";
import { useStore } from "./Store";
import { HeartButton } from "./Shop";

const spring = { type: "spring", stiffness: 300, damping: 34 } as const;

function useEscape(close: () => void, on: boolean) {
  useEffect(() => {
    if (!on) return;
    const f = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [on, close]);
}

function CloseBtn({ onClick, className = "" }: { onClick: () => void; className?: string }) {
  return (
    <button onClick={onClick} aria-label="Close" className={`grid size-10 shrink-0 place-items-center rounded-full border border-ink/15 bg-paper text-xl leading-none transition hover:rotate-90 ${className}`}>
      ×
    </button>
  );
}

function Drawer() {
  const { drawer, setDrawer, list, toggle, order } = useStore();
  const [msg, setMsg] = useState("");
  const [touched, setTouched] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const close = () => setDrawer(false);
  useEscape(close, drawer);

  useEffect(() => {
    if (!touched) setMsg(hintText(list));
  }, [list, touched]);
  useEffect(() => {
    if (drawer) setTimeout(() => closeRef.current?.focus(), 50);
  }, [drawer]);

  return (
    <AnimatePresence>
      {drawer && (
        <>
          <motion.div key="scrim" className="fixed inset-0 z-60 bg-ink/55 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.aside
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Your Dila-Do list"
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={spring}
            className="fixed inset-y-0 right-0 z-70 flex w-full max-w-[440px] flex-col bg-paper"
          >
            <div className="flex items-start justify-between border-b border-ink/10 px-5 pb-4 pt-5">
              <div>
                <h3 className="m-0 font-serif text-3xl font-normal leading-none">Your <em className="text-cherry">Dila-Do</em> list</h3>
                <p className="mt-1.5 text-sm text-muted">
                  {list.length ? `${list.length} piece${list.length > 1 ? "s" : ""} you'd like to be gifted.` : "Nothing hinted yet."}
                </p>
              </div>
              <button ref={closeRef} onClick={close} aria-label="Close" className="grid size-10 shrink-0 place-items-center rounded-full border border-ink/15 text-xl transition hover:rotate-90">×</button>
            </div>
            <div className="flex-1 overflow-auto px-5 py-2">
              <AnimatePresence initial={false}>
                {list.map((id) => {
                  const p = byId[id];
                  return (
                    <motion.div
                      key={id}
                      layout
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40, height: 0, paddingTop: 0, paddingBottom: 0 }}
                      className="grid grid-cols-[64px_1fr_auto] items-center gap-3 overflow-hidden border-b border-ink/10 py-2.5"
                    >
                      <img src={`/img/${p.id}.webp`} alt="" className="h-20 w-16 rounded-lg object-cover" />
                      <div>
                        <b className="block font-serif text-base font-[450] leading-tight">{p.name}</b>
                        <small className="text-[12.5px] text-muted">{catOf(p.cat).name} · {priceText(p)}</small>
                      </div>
                      <button onClick={() => toggle(id)} className="text-[13px] text-muted underline">Remove</button>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              {!list.length && (
                <div className="py-12 text-center text-muted">
                  <motion.span className="ur block text-3xl text-gold" animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>سر جی</motion.span>
                  Your list is empty.<br />Tap ♥ on anything you&apos;d love to be gifted.
                </div>
              )}
            </div>
            {list.length > 0 && (
              <div className="border-t border-ink/10 bg-wall px-5 pb-5 pt-4">
                <label htmlFor="msg" className="text-xs font-bold uppercase tracking-[0.12em] text-gold">Your hint (edit it however you like)</label>
                <textarea
                  id="msg"
                  value={msg}
                  onChange={(e) => { setMsg(e.target.value); setTouched(true); }}
                  className="mb-3 mt-2 min-h-24 w-full resize-y rounded-xl border border-ink/15 bg-paper px-3 py-2.5 text-sm leading-relaxed"
                />
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener")}
                    className="rounded-full bg-cherry px-3 py-3 text-sm font-semibold text-paper transition hover:-translate-y-0.5"
                  >
                    Send the hint ♥
                  </button>
                  <button onClick={() => order(orderText(list))} className="rounded-full bg-ink px-3 py-3 text-sm font-semibold text-paper transition hover:-translate-y-0.5">
                    Order from us
                  </button>
                </div>
                <p className="mt-2.5 text-center text-xs text-muted">
                  {CONFIG.whatsapp ? "Order opens WhatsApp with your list filled in." : "Order copies your list and opens our Instagram DMs. Just paste it in."}
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function ProductModal() {
  const { openProduct, setOpenProduct, has, toggle } = useStore();
  const p = openProduct ? byId[openProduct] : null;
  const close = () => setOpenProduct(null);
  useEscape(close, !!p);

  return (
    <AnimatePresence>
      {p && (
        <>
          <motion.div key="mscrim" className="fixed inset-0 z-60 bg-ink/65 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <div key="modal" className="pointer-events-none fixed inset-0 z-70 grid place-items-center p-3 sm:p-6">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="mtitle"
              data-lenis-prevent
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={spring}
              className="pointer-events-auto relative grid max-h-[calc(100svh-24px)] w-full max-w-[940px] overflow-auto rounded-3xl bg-paper shadow-2xl md:grid-cols-[0.85fr_1fr] md:overflow-hidden"
            >
              <div className="relative bg-black">
                <motion.img
                  layoutId={`img-${p.id}`}
                  src={`/img/${p.id}.webp`}
                  alt={p.name}
                  className="aspect-[4/5] h-full w-full object-cover md:aspect-auto md:max-h-[calc(100svh-48px)]"
                  transition={spring}
                />
              </div>
              <div className="flex flex-col gap-4 p-5 sm:p-8">
                <CloseBtn onClick={close} className="absolute right-3 top-3 md:static md:self-end" />
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="flex flex-col gap-4">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold">{catOf(p.cat).name}</span>
                  <h3 id="mtitle" className="m-0 font-serif text-[clamp(28px,3vw,40px)] font-normal leading-[1.05] tracking-tight">{p.name}</h3>
                  <blockquote className="m-0 rounded-r-xl border-l-[3px] border-cherry bg-wall px-4 py-3.5 font-serif text-lg italic leading-snug">&ldquo;{p.quote}&rdquo;</blockquote>
                  <div className={`text-lg ${p.price == null ? "font-semibold text-gold" : "font-bold"}`}>{priceText(p)}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => <span key={t} className="rounded-full border border-ink/15 px-2.5 py-1 text-xs">{t}</span>)}
                  </div>
                </motion.div>
                <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-2">
                  <button onClick={() => toggle(p.id)} className="inline-flex items-center gap-2 rounded-full bg-cherry px-5 py-3 font-semibold text-paper transition hover:-translate-y-0.5">
                    {has(p.id) ? "♥ In your list" : "♡ Add to Dila-Do list"}
                  </button>
                  <a href={p.reel} target="_blank" rel="noopener" className="rounded-full border border-ink px-5 py-3 font-semibold transition hover:-translate-y-0.5">
                    Watch the reel ↗
                  </a>
                  <HeartButton id={p.id} className="ml-auto hidden sm:grid" />
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

function Toast() {
  const { toast } = useStore();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-90 flex justify-center px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div key={toast} initial={{ opacity: 0, y: 24, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} className="rounded-full bg-ink px-5 py-3 text-sm text-paper shadow-xl">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Overlays() {
  return (
    <>
      <Drawer />
      <ProductModal />
      <Toast />
    </>
  );
}
