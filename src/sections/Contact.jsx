import Button from "../components/Button";
import Section from "../components/Section";
import { useApp } from "../context";
import { CO } from "../data/content";
const F =
  "w-full rounded-xl bg-[var(--bg)] px-4 py-3 text-[var(--fg)] shadow-[inset_0_2px_5px_rgba(0,0,0,.18)] outline-none transition focus:ring-2 focus:ring-[var(--ac)]";
const Ig = (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
  </svg>
);
const Yt = (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
  >
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" />
  </svg>
);
export default function Contact() {
  const { t, th, demo } = useApp();
  const tiles = [
    [t.ct[0], CO.addr],
    [t.ct[1], CO.tel],
    [t.ct[2], CO.mail],
    [t.ct[3], CO.kvk + " · " + CO.eori + " · " + CO.rsin],
  ];
  return (
    <Section id="contact" title={t.contact[0]} lead={t.contact[1]}>
      <div className="grid gap-8 md:grid-cols-[1fr_380px] md:max-lg:grid-cols-1">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            demo();
          }}
          className="card grid gap-4 p-6"
        >
          <input
            // required
            placeholder={t.fn}
            className={F}
          />
          <input
            // required
            type="email"
            placeholder={t.fe}
            className={F}
          />
          <textarea
            // required
            rows="4"
            placeholder={t.fm}
            className={F}
          />
          <div>
            <Button solid type="submit" onClick={demo}>
              {t.send}
            </Button>
          </div>
        </form>
        <div
          className={`rounded-[var(--r)] bg-gradient-to-br p-7 text-[#F6E9DC] ${th.dark ? "from-[#3A1606] to-[#1B0F09] ring-1 ring-[var(--ac)]/30 shadow-[0_0_50px_-18px_rgba(232,137,43,.45)]" : "from-[#2A1206] to-[#4A1D08] shadow-[0_30px_60px_-24px_rgba(42,18,6,.7),inset_0_1px_0_rgba(255,200,140,.18)]"}`}
        >
          <p className="font-serif text-xl">{CO.name}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {tiles.map(([l, v]) => (
              <div
                key={l}
                className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10 transition hover:bg-white/10"
              >
                <p className="text-xs text-[#E8B27A]">{l}</p>
                <p className="mt-1 break-words text-sm leading-snug">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <Button
              onClick={demo}
              className="bg-[#E8892B] text-[#2A1206] shadow-[0_10px_22px_-8px_rgba(232,137,43,.6),inset_0_1px_0_rgba(255,255,255,.4)]"
            >
              {t.wa}
            </Button>
            <Button
              // href={"mailto:" + CO.mail}
              onClick={demo}
              className="text-[#F6E9DC] shadow-[inset_0_0_0_1.5px_rgba(246,233,220,.5)] hover:bg-white/10"
            >
              {t.ct[2]}
            </Button>
          </div>
          <p className="mt-6 flex gap-4 text-[#E8B27A] justify-center">
            <button
              onClick={demo}
              aria-label="Instagram"
              className="cursor-pointer transition hover:text-white"
            >
              {Ig}
            </button>
            <a
              // href="https://www.youtube.com/@fourxb"
              onClick={demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="transition hover:text-white"
            >
              {Yt}
            </a>
          </p>
        </div>
      </div>
    </Section>
  );
}
