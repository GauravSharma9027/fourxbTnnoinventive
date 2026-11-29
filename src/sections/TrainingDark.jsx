import { useState } from "react";
import { useApp } from "../context";
import { Reveal } from "../components/Section";
import { IMAGES } from "../data/images";

export default function TrainingDark() {
  const { t } = useApp();
  const [a, setA] = useState(0);
  const [title, lead, items, note] = t.training;

  return (
    <section
      id="training"
      className="flex min-h-screen md:max-lg:min-h-0 items-center bg-[var(--alt)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-16 md:px-12 md:py-20 md:max-lg:py-12">
        <Reveal>
          <h2 className="font-serif text-2xl leading-snug text-[var(--fg)] md:text-4xl">
            {title}
          </h2>
          <p className="mt-3 max-w-xl text-base text-[var(--mu)]">{lead}</p>
        </Reveal>

        <div 
          className="mt-10 flex flex-col gap-3 md:h-[26rem] lg:h-[20rem] md:flex-row"
        // className="mt-10 flex flex-col gap-3 lg:h-[20rem] md:flex-row md:max-lg:h-auto md:max-lg:flex-col"
        >
          {items.map((x, i) => (
            <button
              key={i}
              onMouseEnter={() => setA(i)}
              onFocus={() => setA(i)}
              onClick={() => setA(i)}
              aria-expanded={a === i}
              className="relative min-h-44 cursor-pointer overflow-hidden rounded-2xl p-6 text-left ring-1 ring-[var(--ln)] shadow-[0_24px_40px_-24px_rgba(0,0,0,.8)] transition-[flex-grow] duration-500"
              style={{
                flexGrow: a === i ? 3 : 1,
                flexBasis: 0,
                background: `linear-gradient(to top,rgba(20,11,7,.96),rgba(20,11,7,.4)),url("${IMAGES.training}") ${i * 50}% center/cover,#24150D`,
              }}
            >
              <span
                className={`font-serif text-4xl text-[var(--ac)] transition-opacity duration-500 ${
                  a === i ? "opacity-0" : "opacity-100"
                }`}
              >
                0{i + 1}
              </span>

              <span className="absolute inset-x-6 bottom-6 block">
                <span className="block font-medium text-[var(--fg)]">
                  {x[0]}
                </span>
                <span
                  className={`block overflow-hidden text-sm text-[var(--mu)] transition-all duration-500 ${a === i ? "mt-2 max-h-32 opacity-100" : "max-h-0 opacity-0"}`}
                >
                  {x[1]}
                </span>
              </span>
            </button>
          ))}
        </div>

        <p className="mt-8 font-serif text-lg text-[var(--ac)]">{note}</p>
      </div>
    </section>
  );
}
