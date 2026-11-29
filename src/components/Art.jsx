import { useState } from "react";
import { IMAGES } from "../data/images";
import { useApp } from "../context";
export function Art({ className = "", v = 0, label = "" }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative grid place-items-center overflow-hidden ${className}`}
      style={{
        background:
          "radial-gradient(circle at 28% 22%,#FFC98A,#E8892B 38%,#B5560A 66%,#4A1500)",
      }}
    >
      <svg
        viewBox="0 0 200 200"
        className="h-4/5 w-4/5 drop-shadow-[0_12px_20px_rgba(50,12,0,.55)]"
        style={{ transform: `rotate(${[-8, 6, -14, 10][v % 4]}deg)` }}
      >
        <defs>
          <linearGradient id="bl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFF6EA" />
            <stop offset=".5" stopColor="#F2C48E" />
            <stop offset="1" stopColor="#A9611F" />
          </linearGradient>
        </defs>
        <path d="M96 106 L168 18 L178 24 L112 116Z" fill="url(#bl)" />
        <path
          d="M104 106 L32 18 L22 24 L88 116Z"
          fill="url(#bl)"
          opacity=".9"
        />
        <path
          d="M90 112 L66 142M110 112 L134 142"
          stroke="url(#bl)"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <circle
          cx="58"
          cy="158"
          r="23"
          fill="none"
          stroke="url(#bl)"
          strokeWidth="9"
        />
        <circle
          cx="142"
          cy="158"
          r="23"
          fill="none"
          stroke="url(#bl)"
          strokeWidth="9"
        />
        <circle
          cx="100"
          cy="108"
          r="6"
          fill="#5A1A00"
          stroke="#FFE2BD"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}



export function Img({ slot, className = "", eager }) {
  const { t } = useApp();
  const [bad, setBad] = useState(false);
  const u = IMAGES[slot];
  const alt = t.alt[slot] || t.alt.p;
  return u && !bad ? (
    <img
      src={u}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      onError={() => setBad(true)}
      className={`object-cover ${className}`}
    />
  ) : (
    <Art className={className} v={+slot.slice(-1) || 0} label={alt} />
  );
}
