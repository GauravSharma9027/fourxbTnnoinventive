import { motion } from "framer-motion";
import { useState } from "react";
import { Img } from "../components/Art";
import { useApp } from "../context";
export default function Faq() {
  const { t, th } = useApp();
  const [o, setO] = useState(0);
  const [title, lead, items] = t.faq;
  return (
    <section id="faq" className="bg-[var(--alt)]">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 py-16 md:grid-cols-[1fr_1.25fr] md:gap-14 md:max-lg:gap-8 md:px-12 md:py-24 md:max-lg:py-12">
        <div className="md:sticky md:top-24">
          <h2 className="font-serif text-2xl leading-snug text-[var(--fg)] md:text-4xl">
            {title}
          </h2>
          <p className="mb-8 mt-3 max-w-xl text-base text-[var(--mu)]">
            {lead}
          </p>
          <Img
            slot="faq"
            className={`max-h-70 w-full rounded-[1rem] shadow-[0_30px_60px_-24px_rgba(60,20,0,.55)] md:h-[30rem] ${th.dark ? "ring-1 ring-[var(--ac)]/30" : ""}`}
          />
        </div>
        <div>
          <div className="grid max-w-3xl gap-3 mt-5">
            {items.map((x, i) => (
              <div key={i} className="card">
                <button
                  onClick={() => setO(o === i ? -1 : i)}
                  aria-expanded={o === i}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left font-medium text-[var(--fg)]"
                >
                  {x[0]}
                  <motion.span
                    animate={{ rotate: o === i ? 45 : 0 }}
                    className="text-2xl text-[var(--ac)]"
                  >
                    +
                  </motion.span>
                </button>
                <motion.div
                  initial={false}
                  animate={{
                    height: o === i ? "auto" : 0,
                    opacity: o === i ? 1 : 0,
                  }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-[var(--mu)]">{x[1]}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
