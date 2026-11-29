import { useApp } from "../context";
import { Reveal } from "../components/Section";
import { Img } from "../components/Art";
export default function TrainingLux() {
  const { t } = useApp();
  const [title, lead, items, note] = t.training;
  return (
    <section
      id="training"
      className="flex min-h-screen md:max-lg:min-h-0 items-center bg-[var(--alt)]"
    >
      <div className="mx-auto grid w-full max-w-7xl items-end gap-12 px-6 py-16 md:grid-cols-2 md:max-lg:grid-cols-1 md:max-lg:gap-10 md:px-12 md:py-20 md:max-lg:py-12">
        <div>
          <Reveal>
            <h2 className="font-serif text-2xl leading-snug text-[var(--fg)] md:text-4xl">
              {title}
            </h2>
            <p className="mt-3 max-w-md text-base text-[var(--mu)]">{lead}</p>
          </Reveal>
          <ol className="mt-10 divide-y divide-[var(--ln)] border-y border-[var(--ln)]">
            {items.map((x, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <li className="flex gap-5 py-5 transition-all duration-300 hover:pl-2">
                  <span className="font-serif text-2xl text-[var(--ac)]">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-medium text-[var(--fg)]">{x[0]}</h3>
                    <p className="mt-1 text-[var(--mu)]">{x[1]}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal className="relative mb-3">
          <Img
            slot="training"
            className="max-h-[18rem] md:max-lg:h-[22rem] md:max-lg:max-h-[22rem] w-full rounded-[1rem] shadow-[0_30px_60px_-24px_rgba(60,20,0,.55)] md:h-[30rem]"
          />
          <div className="absolute inset-x-0 bottom-0 rounded-b-[2rem] bg-gradient-to-t from-[#2A1206]/85 to-transparent p-8 pt-24">
            <p className="font-serif text-lg text-[#FBF6F0]">{note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
