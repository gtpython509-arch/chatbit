"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { byId, CONFIG, type CategoryId } from "@/lib/data";
import { lockScroll } from "./SmoothScroll";

type Filter = CategoryId | "all";

type Store = {
  list: string[];
  has: (id: string) => boolean;
  toggle: (id: string) => void;
  filter: Filter;
  setFilter: (f: Filter) => void;
  openProduct: string | null;
  setOpenProduct: (id: string | null) => void;
  drawer: boolean;
  setDrawer: (v: boolean) => void;
  toast: string | null;
  showToast: (t: string) => void;
  order: (text: string) => void;
  bump: number;
};

const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside provider");
  return s;
};

const KEY = "dilado";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [list, setList] = useState<string[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [openProduct, setOpenProduct] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [bump, setBump] = useState(0);
  const loaded = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(saved)) setList(saved.filter((id) => byId[id]));
    } catch {}
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch {}
  }, [list]);

  useEffect(() => lockScroll(drawer || !!openProduct), [drawer, openProduct]);

  const showToast = useCallback((t: string) => {
    setToast(t);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const toggle = useCallback(
    (id: string) => {
      const on = list.includes(id);
      setList(on ? list.filter((x) => x !== id) : [...list, id]);
      if (!on) setBump((b) => b + 1);
      showToast(on ? "Removed from your list" : "Added to your Dila-Do list ♥");
    },
    [list, showToast],
  );

  const order = useCallback(
    (text: string) => {
      if (CONFIG.whatsapp) {
        window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
        return;
      }
      const go = () => window.open(`https://ig.me/m/${CONFIG.instagram}`, "_blank", "noopener");
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
          showToast("Order copied. Paste it in our DMs");
          go();
        }, go);
      } else go();
    },
    [showToast],
  );

  const value = useMemo<Store>(
    () => ({
      list, has: (id) => list.includes(id), toggle, filter, setFilter,
      openProduct, setOpenProduct, drawer, setDrawer, toast, showToast, order, bump,
    }),
    [list, toggle, filter, openProduct, drawer, toast, showToast, order, bump],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
