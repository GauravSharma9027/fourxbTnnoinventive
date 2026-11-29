import { useState } from "react";
import { useApp } from "../context";
import Section, { Reveal } from "../components/Section";
import Button from "../components/Button";
import { Img } from "../components/Art";
import { PRODUCTS, STEEL } from "../data/content";
export default function Shop() {
  const { t, demo } = useApp();
  const [f, setF] = useState(-1);
  const [q, setQ] = useState("");
  const list = PRODUCTS.filter(
    (p) =>
      (f < 0 || p.s === f) &&
      STEEL[p.s].toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <Section id="shop" title={t.shop[0]} lead={t.shop[1]}>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.sx}
          aria-label={t.sx}
          className="w-56 rounded-full bg-[var(--card)] px-5 py-2.5 text-sm text-[var(--fg)] shadow-[inset_0_2px_5px_rgba(0,0,0,.18)] outline-none focus:ring-2 focus:ring-[var(--ac)]"
        />
        {[-1, 0, 1, 2, 3].map((k) => (
          <Button
            key={k}
            onClick={() => setF(k)}
            solid={f === k}
            outline={f !== k}
            className="!px-4 !py-2"
          >
            {k < 0 ? t.all : STEEL[k]}
          </Button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => (
          <Reveal key={p.s}>
            <article className="card overflow-hidden">
              <div className="relative overflow-hidden">
                <Img
                  slot={"p" + p.s}
                  className={`h-48 w-full ${p.s > 1 ? "scale-x-[-1]" : ""}`}
                />
                <span
                  className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium shadow-[0_4px_10px_-4px_rgba(0,0,0,.4)] ${p.in ? "bg-emerald-50 text-emerald-800" : "bg-stone-200 text-stone-600"}`}
                >
                  {p.in ? t.stock : t.oos}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-medium text-[var(--fg)]">
                  FourXB {STEEL[p.s]}
                </h3>
                <p className="mt-1 font-serif text-xl text-[var(--ac)]">
                  € {p.p},00
                </p>
                <p className="mt-2 text-sm text-[var(--mu)]">{t.pd[p.s]}</p>
                <div className="mt-5 flex justify-between gap-2">
                  <Button outline onClick={demo} className="!px-5 !py-2">
                    {t.vw}
                  </Button>
                  <Button
                    solid
                    onClick={demo}
                    disabled={!p.in}
                    className={`!px-4 !py-2 ${p.in ? "" : "cursor-not-allowed opacity-50"}`}
                  >
                    {t.add}
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="mt-8 flex justify-center">
        <Button outline onClick={demo}>
          {t.all2}
        </Button>
      </div>
    </Section>
  );
}
