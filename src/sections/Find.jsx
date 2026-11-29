import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../context";
import Section from "../components/Section";
import Button from "../components/Button";
import { Img } from "../components/Art";
import { STEEL, HRC } from "../data/content";
export default function Find() {
  const { t, d } = useApp();
  const [k, setK] = useState(0);
  return (
    <Section id="find" title={t.find[0]} lead={t.find[1]}>
      <p className="mb-4 inline-block rounded-full bg-[var(--card)] px-4 py-1.5 text-xs text-[var(--ac)] shadow-[inset_0_1px_3px_rgba(0,0,0,.2)]">
        {t.fnote}
      </p>
      <div className="grid items-center gap-8 md:grid-cols-2 md:max-lg:grid-cols-1 justify-center">
        <div className="grid gap-3" role="tablist">
          {t.steel.map((x, i) => (
            <motion.button
              key={i}
              role="tab"
              aria-selected={k === i}
              whileHover={{ x: 8 }}
              animate={{ x: k === i ? 8 : 0 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setK(i)}
              className={`card cursor-pointer border-l-4 p-5 text-left font-medium text-[var(--fg)] ${k === i ? "border-[var(--ac)] bg-[var(--ac)]/10 ring-1 ring-[var(--ac)]" : "border-transparent hover:border-[var(--ac)]"}`}
            >
              {x[1]}
            </motion.button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={k}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="card p-6  flex flex-col sm:flex-row justify-between sm:items-center"
          >
            <div>
              <p className="text-sm text-[var(--ac)]">{t.rec}</p>
              <p className="mt-2 font-serif text-4xl text-[var(--fg)]">
                {STEEL[k]}
              </p>
              <p className="mt-2 text-[var(--mu)]">
                {t.steel[k][0]} · {HRC[k]}
              </p>
              <Button solid href="#shop" className="mt-6">
                {t.c1}
              </Button>
            </div>

            {<Img slot={"p" + k} className="h-44 mt-6 sm:mt-0 sm:w-[50%] rounded-xl" />}
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}
