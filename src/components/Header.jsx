// import { useState } from "react";
// import { motion, useScroll } from "framer-motion";
// import { useApp } from "../context";
// import { LANGS } from "../data/content";
// import logo from "../assets/FourxbLogo.png"
// import Flag from "./Flag";
// const Ic = ({ d, label, onClick }) => (
//   <motion.button
//     whileTap={{ scale: 0.88 }}
//     whileHover={{ y: -2 }}
//     onClick={onClick}
//     aria-label={label}
//     className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-[var(--mu)] transition hover:text-[var(--ac)]"
//   >
//     <svg
//       viewBox="0 0 24 24"
//       className="h-5 w-5"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="1.6"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <path d={d} />
//     </svg>
//   </motion.button>
// );
// export default function Header() {
//   const { t, lang, setLang, th, demo } = useApp();
//   const { scrollYProgress } = useScroll();
//   const [m, setM] = useState(false);
//   return (
//     <header className="sticky top-0 z-40 bg-[var(--bg)]/85 shadow-[0_8px_24px_-16px_rgba(0,0,0,.4)] backdrop-blur">
//       <motion.div
//         style={{ scaleX: scrollYProgress }}
//         className="absolute inset-x-0 top-0 h-0.5 origin-left bg-[var(--ac)]"
//       />
//       <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 md:px-12">
//         <a
//           href="#"
//           className={th.dark ? "rounded-full p-0.5" : ""}
//         >
//           <img
//             src={logo}
//             alt="FourXB"
//             width="56"
//             height="56"
//             className={`h-14 w-14 object-contain ${th.dark ? "" : "mix-blend-multiply"}`}
//           />
//         </a>
//         <nav className="hidden gap-8 text-sm lg:flex">
//           {t.nav.map((n, i) => (
//             <button
//               key={i}
//               onClick={demo}
//               className="cursor-pointer text-[var(--mu)] transition hover:text-[var(--ac)]"
//             >
//               {n}
//             </button>
//           ))}
//         </nav>
//         <div className="flex items-center gap-1">
//           <Ic
//             label={t.srch}
//             onClick={demo}
//             d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3"
//           />
//           <Ic
//             label={t.acct}
//             onClick={demo}
//             d="M20 21a8 8 0 0 0-16 0M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
//           />
//           <Ic
//             label={t.cart}
//             onClick={demo}
//             d="M3 4h2l2.4 11h10.2L20 7H6M9 20h.01M17 20h.01"
//           />
//           <div className="ml-2 flex gap-1" role="group" aria-label="Language">
//             {LANGS.map(([k, n]) => (
//               <motion.button
//                 key={k}
//                 whileTap={{ scale: 0.85 }}
//                 whileHover={{ y: -2 }}
//                 title={n}
//                 aria-label={n}
//                 aria-pressed={lang === k}
//                 onClick={() => setLang(k)}
//                 className={`flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-1 text-xs text-[var(--fg)] ${lang === k ? "bg-[var(--ac)]/20 ring-1 ring-[var(--ac)] shadow-[inset_0_1px_3px_rgba(0,0,0,.2)]" : "opacity-60 hover:opacity-100"}`}
//               >
//                 <Flag l={k} />
//                 {k.toUpperCase()}
//               </motion.button>
//             ))}
//           </div>
//           <button
//             onClick={() => setM(!m)}
//             aria-expanded={m}
//             aria-label="Menu"
//             className="ml-1 grid h-9 w-9 cursor-pointer place-items-center rounded-full text-xl text-[var(--fg)] lg:hidden"
//           >
//             {m ? "×" : "☰"}
//           </button>
//         </div>
//       </div>
//       {m && (
//         <nav className="grid gap-1 border-t border-[var(--ln)] px-6 py-3 lg:hidden">
//           {t.nav.map((n, i) => (
//             <button
//               key={i}
//               onClick={() => {
//                 setM(false);
//                 demo();
//               }}
//               className="cursor-pointer py-2 text-left text-[var(--fg)]"
//             >
//               {n}
//             </button>
//           ))}
//         </nav>
//       )}
//     </header>
//   );
// }

import { useState } from "react";
import { motion, useScroll } from "framer-motion";
import { useApp } from "../context";
import { LANGS } from "../data/content";
import logo from "../assets/FourxbLogo.png";
import Flag from "./Flag";

const Ic = ({ d, label, onClick }) => (
  <motion.button
    whileTap={{ scale: 0.88 }}
    whileHover={{ y: -2 }}
    onClick={onClick}
    aria-label={label}
    className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-[var(--mu)] transition hover:text-[var(--ac)]"
  >
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  </motion.button>
);

export default function Header() {
  const { t, lang, setLang, th, demo } = useApp();
  const { scrollYProgress } = useScroll();

  const [m, setM] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg)]/85 shadow-[0_8px_24px_-16px_rgba(0,0,0,.4)] backdrop-blur">
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-[var(--ac)]"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 md:px-12">
        {/* Logo */}
        <a href="#" className={th.dark ? "rounded-full p-0.5" : ""}>
          <img
            src={logo}
            alt="FourXB"
            width="56"
            height="56"
            className={`h-16 w-16 object-contain md:h-14 md:w-14 ${
              th.dark ? "" : "mix-blend-multiply"
            }`}
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden gap-8 text-sm lg:flex">
          {t.nav.map((n, i) => (
            <button
              key={i}
              onClick={demo}
              className="cursor-pointer text-[var(--mu)] transition hover:text-[var(--ac)]"
            >
              {n}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          {/* Search - Hidden on Mobile */}
          <div className="hidden md:block">
            <Ic
              label={t.srch}
              onClick={demo}
              d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3"
            />
          </div>

          {/* My Account - Hidden on Mobile */}
          <div className="hidden md:block">
            <Ic
              label={t.acct}
              onClick={demo}
              d="M20 21a8 8 0 0 0-16 0M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
            />
          </div>

          {/* Cart */}
          <Ic
            label={t.cart}
            onClick={demo}
            d="M3 4h2l2.4 11h10.2L20 7H6M9 20h.01M17 20h.01"
          />

          {/* Language Switcher - Tablet and Desktop */}
          <div
            className="ml-2 hidden gap-1 md:flex"
            role="group"
            aria-label="Language"
          >
            {LANGS.map(([k, n]) => (
              <motion.button
                key={k}
                whileTap={{ scale: 0.85 }}
                whileHover={{ y: -2 }}
                title={n}
                aria-label={n}
                aria-pressed={lang === k}
                onClick={() => setLang(k)}
                className={`flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-1 text-xs text-[var(--fg)] ${
                  lang === k
                    ? "bg-[var(--ac)]/20 ring-1 ring-[var(--ac)] shadow-[inset_0_1px_3px_rgba(0,0,0,.2)]"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                <Flag l={k} />
                {k.toUpperCase()}
              </motion.button>
            ))}
          </div>

          {/* Mobile and Tablet Menu Button */}
          <button
            onClick={() => setM(!m)}
            aria-expanded={m}
            aria-label="Menu"
            className="ml-1 grid h-9 w-9 cursor-pointer place-items-center rounded-full text-xl text-[var(--fg)] lg:hidden"
          >
            {m ? "×" : "☰"}
          </button>
        </div>
      </div>

      {/* Full Screen Mobile and Tablet Menu */}
      {m && (
        <div className="fixed inset-0 z-[60] h-[100dvh] w-screen overflow-y-auto bg-[var(--bg)]">
          {/* Menu Header */}
          <div className="flex items-center justify-between border-b border-[var(--ln)] px-6 py-4 md:px-12">
            <img
              src={logo}
              alt="FourXB"
              width="56"
              height="56"
              className={`h-14 w-14 object-contain ${
                th.dark ? "" : "mix-blend-multiply"
              }`}
            />

            {/* Close Menu */}
            <button
              onClick={() => {
                setM(false);
                setLanguageOpen(false);
              }}
              aria-label="Close menu"
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-3xl text-[var(--fg)] transition hover:text-[var(--ac)]"
            >
              ×
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-6 py-8 md:px-12">
            {t.nav.map((n, i) => (
              <button
                key={i}
                onClick={() => {
                  setM(false);
                  setLanguageOpen(false);
                  demo();
                }}
                className="cursor-pointer border-b border-[var(--ln)] py-4 text-left text-lg text-[var(--fg)] transition hover:text-[var(--ac)]"
              >
                {n}
              </button>
            ))}

            {/* My Account - Mobile Only */}
            <button
              onClick={() => {
                setM(false);
                demo();
              }}
              className="flex cursor-pointer items-center gap-3 border-b border-[var(--ln)] py-4 text-left text-lg text-[var(--fg)] transition hover:text-[var(--ac)] md:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21a8 8 0 0 0-16 0M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
              </svg>

              {t.acct}
            </button>

            {/* Mobile Language Switcher */}
            <div className="mt-5 md:hidden">
              <button
                onClick={() => setLanguageOpen(!languageOpen)}
                aria-expanded={languageOpen}
                className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-[var(--ln)] px-4 py-3 text-left text-[var(--fg)]"
              >
                <span className="flex items-center gap-2">
                  <Flag l={lang} />
                  <span>Language ({lang.toUpperCase()})</span>
                </span>

                <span className="text-xl">{languageOpen ? "−" : "+"}</span>
              </button>

              {/* Three Language Buttons */}
              {languageOpen && (
                <div
                  className="mt-3 flex flex-wrap gap-3"
                  role="group"
                  aria-label="Language"
                >
                  {LANGS.map(([k, n]) => (
                    <motion.button
                      key={k}
                      whileTap={{ scale: 0.85 }}
                      whileHover={{ y: -2 }}
                      title={n}
                      aria-label={n}
                      aria-pressed={lang === k}
                      onClick={() => {
                        setLang(k);
                        setLanguageOpen(false);
                      }}
                      className={`flex cursor-pointer items-center gap-2 rounded-md border px-4 py-2 text-sm text-[var(--fg)] ${
                        lang === k
                          ? "border-[var(--ac)] bg-[var(--ac)]/20 shadow-[inset_0_1px_3px_rgba(0,0,0,.2)]"
                          : "border-[var(--ln)] opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Flag l={k} />
                      {k.toUpperCase()}
                    </motion.button>
                  ))}
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}