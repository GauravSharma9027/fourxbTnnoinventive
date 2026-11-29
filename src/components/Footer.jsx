import { useApp } from "../context";
import Button from "./Button";
import { CO } from "../data/content";
import footerLogo from "../assets/FourxbLogo.png"
const L = ({ children, demo }) => (
  <button
    onClick={demo}
    className="block cursor-pointer py-1 text-left transition hover:text-[var(--ac)]"
  >
    {children}
  </button>
);
export default function Footer() {
  const { t, th, demo } = useApp();
  const f = t.f;
  const cols = [
    [t.fnav, [t.nav[0], t.nav[1], t.nav[2], t.nav[4]]],
    [f[0], [f[5], "440C", "VG-10", "ATS-314", "Powder Steel"]],
    [f[2], [f[8], f[9], f[10], t.training[0], f[11]]],
  ];
  return (
    <footer className="bg-[var(--card)] shadow-[inset_0_12px_24px_-18px_rgba(0,0,0,.35)]">
      <div className="mx-auto max-w-7xl px-6 pt-14 text-sm text-[var(--mu)] md:px-12">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 md:max-lg:grid-cols-2">
          <div>
            <span
              className={`inline-block ${th.dark ? "rounded-full p-0.5" : ""}`}
            >
              <img
                src={footerLogo}
                alt="FourXB"
                width="64"
                height="64"
                className={`h-16 w-16 object-contain ${th.dark ? "" : "mix-blend-multiply"}`}
              />
            </span>
            <p className="mt-3 font-serif text-lg text-[var(--fg)]">
              {CO.name}
            </p>
            <p className="mt-2 max-w-xs">{t.fd}</p>
          </div>
          {cols.map(([h, links]) => (
            <div key={h}>
              <p className="font-medium text-[var(--fg)]">{h}</p>
              <div className="mt-3">
                {links.map((l) => (
                  <L key={l} demo={demo}>
                    {l}
                  </L>
                ))}
              </div>
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            demo();
          }}
          className="mt-12 flex flex-col gap-4 rounded-2xl bg-[var(--bg)] p-6 shadow-[inset_0_2px_6px_rgba(0,0,0,.12)] md:flex-row md:items-center md:justify-between"
        >
          <div>
            <p className="font-serif text-lg text-[var(--fg)]">{t.nws}</p>
            <p className="mt-1">{t.nwd}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <input
              // required
              type="email"
              placeholder={t.nlp}
              aria-label={t.nlp}
              className="w-full rounded-full bg-[var(--card)] px-5 py-2.5 text-[var(--fg)] shadow-[inset_0_2px_5px_rgba(0,0,0,.18)] outline-none focus:ring-2 focus:ring-[var(--ac)] sm:w-64"
            />
            <Button onClick={demo} solid type="submit" className="!py-2.5">
              {t.sub2}
            </Button>
          </div>
        </form>
        <div className="mt-10 flex flex-col gap-2 py-6 text-xs shadow-[0_-1px_0_var(--ln)] md:flex-row md:items-center md:justify-between">
          
          <p>
            Designed &amp; Developed by InnoInventive · © 2026 InnoInventive
            
          </p>
          <button
              onClick={demo}
              className="cursor-pointer hover:text-[var(--ac)]"
            >
              {f[15]}
            </button>
        </div>
        <div className="h-14" />
      </div>
    </footer>
  );
}
