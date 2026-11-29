import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useApp } from "../context";
import Button from "../components/Button";

import { Img } from "../components/Art";
const V = {
  enter: (d) => ({ opacity: 0, x: d * 60 }),
  center: { opacity: 1, x: 0 },
  exit: (d) => ({ opacity: 0, x: d * -60 }),
};
const Arrow = ({ onClick, children, label }) => (
  <motion.button
    whileHover={{ scale: 1.1 }} only
    whileTap={{ scale: 0.88 }}
    onClick={onClick}
    aria-label={label}
    className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-[var(--card)] text-[var(--ac)] shadow-[0_8px_16px_-6px_rgba(0,0,0,.4),inset_0_1px_0_var(--hi)]"
  >
    {children}
  </motion.button>
);
export default function Hero() {
  const { t, th } = useApp();
  const rm = useReducedMotion();
  const [[i, dir], set] = useState([0, 1]);
  const [hold, setHold] = useState(false);
  const [paused, setPaused] = useState(false);
  const slides = [
    { h: t.h, sub: t.sub, cta: t.c1, to: "#shop", img: "hero1" },
    { h: [t.st[0]], sub: t.st[1], cta: t.c2, to: "#find", img: "hero2" },
    {
      h: [t.craft[0]],
      sub: t.craft[1],
      cta: t.more,
      to: "#craft",
      img: "hero3",
    },
  ];
  const go = (n) => set(([c]) => [(c + n + 3) % 3, n]);
  useEffect(() => {
    if (hold || paused || rm) return;
    const id = setInterval(() => go(1), 7000);
    return () => clearInterval(id);
  }, [hold, paused, rm]);
  const s = slides[i];
  const H = i === 0 ? "h1" : "h2";
  const img = th.dark
    ? "h-[54vh] md:max-lg:h-[22rem] w-full rounded-t-[160px] rounded-b-2xl shadow-[0_0_60px_-10px_rgba(232,137,43,.5)]"
    : "h-[54vh] md:max-lg:h-[22rem] w-full rounded-2xl shadow-[0_30px_60px_-24px_rgba(60,20,0,.5)]";
  return (
    <section
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      className="relative min-h-[calc(100vh-72px)] md:max-lg:min-h-0 overflow-hidden"
      style={
        th.dark
          ? {
            background:
              "radial-gradient(ellipse at 70% 40%,#4A1500,#140B07 70%)",
          }
          : undefined
      }
    >
      <AnimatePresence mode="wait" custom={dir}>
        <motion.div
          key={i}
          custom={dir}
          variants={V}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.5 }}
          className="mx-auto grid min-h-[calc(100vh-72px)] md:max-lg:min-h-0 max-w-7xl items-center gap-10 md:max-lg:gap-8 px-6 pb-24 pt-12 md:max-lg:pt-10 md:grid-cols-2 md:px-12"
        >
          <div>
            <H className="font-serif text-3xl leading-tight text-[var(--fg)] md:text-[2.5rem] md:max-lg:text-[2rem]">
              {s.h.map((x, k) => (
                <span key={k} className="block">
                  {x}
                </span>
              ))}
            </H>
            <p className="mt-5 max-w-md text-base text-[var(--mu)]">{s.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button solid href={s.to}>
                {s.cta}
              </Button>
              {i === 0 ? (
                <Button outline href="#find">
                  {t.c2}
                </Button>
              ) : (
                <Button outline href="#shop">
                  {t.c1}
                </Button>
              )}
            </div>
          </div>
          <Img slot={s.img} eager className={img} />
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-6 left-6 flex items-center gap-2 md:left-12">
        <Arrow onClick={() => go(-1)} label={t.ctl[0]}>
          ‹
        </Arrow>
        <div className="flex">
          {slides.map((_, k) => (
            <button
              key={k}
              aria-label={"Slide " + (k + 1)}
              onClick={() => set([k, k > i ? 1 : -1])}
              className="grid h-8 w-6 cursor-pointer place-items-center"
            >
              <span
                className={`block h-2 rounded-full transition-all ${k === i ? "w-6 bg-[var(--ac)]" : "w-2 bg-[var(--mu)]/50"}`}
              />
            </button>
          ))}
        </div>
        <Arrow onClick={() => go(1)} label={t.ctl[1]}>
          ›
        </Arrow>
        <Arrow
          onClick={() => setPaused((p) => !p)}
          label={paused ? t.ctl[3] : t.ctl[2]}
        >
          {paused ? "▶" : "❚❚"}
        </Arrow>
      </div>
    </section>
  );
}
