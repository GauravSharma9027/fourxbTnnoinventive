import { useApp } from "../context";
import Section, { Reveal } from "../components/Section";
import Button from "../components/Button";
export default function Info({ k, alt, steps, link, ctaKey, rf }) {
    const { t, th, d, demo } = useApp();
    const lux = d === 0;
    const [title, lead, items, note] = t[k];
    const rows = th.info === "rows";
    const cols = items.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4";
    const lk = lux && link;
    const ctas = lux && ctaKey ? [].concat(t[ctaKey]) : [];
    return (
        <Section id={k} alt={alt} title={title} lead={lead}>
            <div
                className={`grid gap-5 ${rows ? "md:grid-cols-2 " + (items.length === 3 ? "md:max-lg:grid-cols-2" : "") : "sm:grid-cols-2 " + cols + (items.length === 3 ? " md:max-lg:grid-cols-3" : "")}`}
            >
                {items.map((x, i) => {
                    const W = lk ? "button" : "div";
                    return (
                        <Reveal key={i} delay={i * 0.08}>
                            <W
                                onClick={lk ? demo : undefined}
                                className={`card group flex h-full w-full gap-4 p-6 text-left ${rows ? "items-center" : "flex-col"} ${lux && rf ? "border-t-2 border-[var(--ac)]" : ""} ${lk ? "cursor-pointer" : ""}`}
                            >
                                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--ac)] font-serif text-lg text-white shadow-[inset_0_2px_4px_rgba(255,255,255,.4),0_6px_12px_-4px_rgba(90,26,0,.5)]">
                                    {steps ? i + 1 : "✓"}
                                </span>
                                <span className="block">
                                    <span className="block font-medium text-[var(--fg)]">
                                        {x[0]}
                                    </span>
                                    <span className="mt-1 block text-[var(--mu)]">{x[1]}</span>
                                    {lk && (
                                        <span className="mt-3 inline-block text-sm text-[var(--ac)] transition group-hover:translate-x-1">
                                            {t.more} →
                                        </span>
                                    )}
                                </span>
                            </W>
                        </Reveal>
                    );
                })}
            </div>
            {note && (
                <p className="mt-8 font-serif text-lg text-[var(--ac)]">{note}</p>
            )}
            {ctas.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3">
                    {ctas.map((c, i) => (
                        <Button key={c} solid={i === 0} outline={i > 0} onClick={demo}>
                            {c}
                        </Button>
                    ))}
                </div>
            )}
        </Section>
    );
}
