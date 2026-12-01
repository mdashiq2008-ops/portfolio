/** Static stand-in used when WebGL is unavailable, the scene fails, or while the 3D chunk loads. */
export default function HeroFallback() {
  return (
    <svg className="hero-fallback" viewBox="0 0 400 420" role="img" aria-label="Stylised black chrome android bust">
      <defs>
        <radialGradient id="hf-head" cx="35%" cy="25%" r="80%">
          <stop offset="0" stopColor="#3a3d46" />
          <stop offset="0.25" stopColor="#0b0c10" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <linearGradient id="hf-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14161b" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
      </defs>
      <path d="M0 420 C 10 330 80 290 200 290 C 320 290 390 330 400 420 Z" fill="url(#hf-body)" stroke="#5b8cff" strokeOpacity=".5" />
      <rect x="170" y="250" width="60" height="60" rx="26" fill="#07080b" />
      <rect x="112" y="150" width="22" height="56" rx="9" fill="#0d0e12" stroke="#f4f4f1" strokeOpacity=".25" />
      <rect x="266" y="150" width="22" height="56" rx="9" fill="#0d0e12" stroke="#f4f4f1" strokeOpacity=".25" />
      <path d="M200 20 C 138 20 124 96 128 152 C 132 220 160 270 200 270 C 240 270 268 220 272 152 C 276 96 262 20 200 20 Z" fill="url(#hf-head)" stroke="#f4f4f1" strokeOpacity=".4" />
      <ellipse cx="170" cy="70" rx="14" ry="8" fill="#f4f4f1" opacity=".75" transform="rotate(-28 170 70)" />
    </svg>
  );
}
