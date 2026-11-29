import { useState } from "react";
import { motion } from "framer-motion";
import { useApp } from "../context";
import Section, { Reveal } from "../components/Section";
import Button from "../components/Button";
import { Img } from "../components/Art";
import { STEEL, HRC } from "../data/content";
export default function Steel() {
  const { t, th } = useApp();
  const [i, setI] = useState(0);
  const s = t.steel;
  if (th.steel === "tabs")
    return (
      <Section id="steel" alt title={t.st[0]} lead={t.st[1]}>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <Img
              slot="steel"
              className="h-60 w-full mb-10 sm:hidden rounded-3xl shadow-[0_30px_60px_-20px_rgba(60,20,0,.5)]"
            />
            <div className="flex flex-wrap gap-2" role="tablist">
              {STEEL.map((x, k) => (
                <Button
                  key={k}
                  role="tab"
                  aria-selected={i === k}
                  onClick={() => setI(k)}
                  solid={i === k}
                  outline={i !== k}
                  className="!py-2"
                >
                  {x}
                </Button>
              ))}
            </div>
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              className="card mt-8 p-6"
            >
              <h3 className="font-serif text-2xl text-[var(--fg)]">
                {s[i][0]}
              </h3>
              <p className="mt-2 text-[var(--mu)]">{s[i][1]}</p>
              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-[var(--mu)]">{t.hard}</dt>
                  <dd className="mt-1 font-medium text-[var(--fg)]">
                    {HRC[i]}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--mu)]">{t.bestL}</dt>
                  <dd className="mt-1 font-medium text-[var(--fg)]">
                    {t.best[i]}
                  </dd>
                </div>
              </dl>
            </motion.div>
          </div>
          <Img
            slot="steel"
            className="h-60 w-full hidden sm:block rounded-3xl shadow-[0_30px_60px_-20px_rgba(60,20,0,.5)]"
          />
        </div>
      </Section>
    );
  return (
    <Section id="steel" alt title={t.st[0]} lead={t.st[1]}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {s.map((x, k) => (
          <Reveal key={k}>
            <div className="card h-full p-6">
              <p className="font-serif text-2xl text-[var(--ac)]">{STEEL[k]}</p>
              <h3 className="mt-4 font-medium text-[var(--fg)]">{x[0]}</h3>
              <p className="mt-1 text-[var(--mu)]">{x[1]}</p>
              <p className="mt-5 text-sm text-[var(--mu)]">
                {t.bestL}:{" "}
                <b className="font-medium text-[var(--fg)]">{t.best[k]}</b>
              </p>
              <p className="mt-1 text-sm text-[var(--mu)]">
                {t.hard}:{" "}
                <b className="font-medium text-[var(--fg)]">{HRC[k]}</b>
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
