import { useApp } from "../context";
import Section, { Reveal } from "../components/Section";
import Button from "../components/Button";
export default function WarrantyDark() {
  const { t, demo } = useApp();
  const [title, lead, items] = t.warranty;
  const big = (items[0][0].match(/^\d+/) || ["2"])[0];
  const rest = items[0][0].replace(/^\d+[-\s]*/, "");
  return (
    <Section id="warranty" alt title={title} lead={lead}>
      <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:max-lg:grid-cols-1">
        <Reveal>
          <div
            className="h-full rounded-[var(--r)] p-8 ring-1 ring-[var(--ac)]/30 shadow-[0_0_50px_-18px_rgba(232,137,43,.5)]"
            style={{
              background:
                "radial-gradient(circle at 20% 10%,#5A1A00,#1B0F09 70%)",
            }}
          >
            <span className="font-serif text-8xl leading-none text-[var(--ac)] drop-shadow-[0_0_30px_rgba(232,137,43,.5)]">
              {big}
            </span>
            <h3 className="mt-2 font-serif text-2xl text-[var(--fg)]">
              {rest}
            </h3>
            <p className="mt-3 max-w-sm text-[var(--mu)]">{items[0][1]}</p>
            <div className="mt-8 flex flex-wrap gap-3 ">
              <Button solid onClick={demo}>
                {t.wb[0]}
              </Button>
              <Button outline onClick={demo}>
                {t.wb[1]}
              </Button>
            </div>
          </div>
        </Reveal>
        <div className=" divide-y divide-[var(--ln)] self-center border-y border-[var(--ln)]">
          {items.slice(1).map((x, i) => (
            <Reveal key={i} delay={0.1 * (i + 1)}>
              <button
                onClick={demo}
                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left transition-all duration-300 hover:pl-3"
              >
                <span>
                  <span className="block font-serif text-xl text-[var(--fg)]">
                    {x[0]}
                  </span>
                  <span className="mt-1 block text-[var(--mu)]">{x[1]}</span>
                </span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[var(--ac)] shadow-[inset_0_0_0_1.5px_var(--ac)] transition group-hover:bg-[var(--ac)] group-hover:text-[#140B07]">
                  →
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
