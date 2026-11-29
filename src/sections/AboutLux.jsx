import { Img } from "../components/Art";
import Button from "../components/Button";
import { Reveal } from "../components/Section";
import { useApp } from "../context";

export default function AboutLux() {
  const { t, th, demo } = useApp();
  const f = t.founder;
  return (
    <section
      id="founder"
      className="flex min-h-screen md:max-lg:min-h-0 items-center"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-6 py-16 md:grid-cols-[1fr_1.1fr] md:px-12 md:py-20 md:max-lg:py-12 md:max-lg:gap-10">
        <Reveal className="relative">
          <Img
            slot="founder"
            className={`h-[26rem] w-full rounded-[1rem] shadow-[0_30px_60px_-24px_rgba(60,20,0,.55)] md:h-[30rem] ${th.dark ? "ring-1 ring-[var(--ac)]/30" : ""}`}
          />
          <div className="absolute -bottom-6 right-3 rounded-2xl bg-[var(--card)] px-6 py-4 shadow-[0_20px_40px_-16px_rgba(0,0,0,.5),inset_0_1px_0_var(--hi)] md:-right-6">
            <p className="font-serif text-lg text-[var(--fg)]">{f[0]}</p>
            <p className="text-sm text-[var(--ac)]">{f[3].join(" · ")}</p>
          </div>
        </Reveal>
        <Reveal>
          <p className="flex items-center gap-3 text-sm font-medium text-[var(--ac)]">
            <span className="h-px w-10 bg-[var(--ac)]" />
            {t.nav[1]}
          </p>
          <h2 className="mt-4 font-serif text-2xl leading-snug text-[var(--fg)] md:text-4xl">
            {f[1]}
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--mu)]">
            {t.abp}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {f[3].map((r) => (
              <span
                key={r}
                className="rounded-full bg-[var(--card)] px-4 py-2 text-sm text-[var(--ac)] shadow-[inset_0_1px_3px_rgba(0,0,0,.2)]"
              >
                {r}
              </span>
            ))}
          </div>
          <Button solid onClick={demo} className="mt-8">
            {t.abb}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
