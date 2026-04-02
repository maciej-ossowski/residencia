export function HeroGlobeIllustration() {
  return (
    <svg
      viewBox="0 0 520 520"
      className="geo-illustration geo-illustration-hero"
      role="img"
      aria-label="Stylized globe with international mobility connections"
    >
      <defs>
        <linearGradient id="globeStroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9b5d67" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#d3b79a" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      <circle cx="260" cy="260" r="170" className="geo-orb geo-orb-outer" />
      <circle cx="260" cy="260" r="122" className="geo-orb geo-orb-inner" />

      <ellipse cx="260" cy="260" rx="170" ry="68" className="geo-line geo-line-faint geo-rotate-slow" />
      <ellipse cx="260" cy="260" rx="170" ry="108" className="geo-line geo-line-faint geo-rotate-reverse" />
      <ellipse cx="260" cy="260" rx="74" ry="170" className="geo-line geo-line-faint geo-rotate-slow" />
      <ellipse cx="260" cy="260" rx="122" ry="170" className="geo-line geo-line-faint geo-rotate-reverse" />

      <path
        d="M118 304C164 238 216 205 270 198C331 190 381 214 422 252"
        className="geo-line geo-line-strong geo-draw"
      />
      <path
        d="M138 193C187 223 236 236 283 231C331 226 369 200 397 171"
        className="geo-line geo-line-soft geo-draw-delay"
      />
      <path
        d="M154 348C210 305 276 284 330 292C372 299 404 322 424 356"
        className="geo-line geo-line-soft geo-draw-slower"
      />

      <circle cx="138" cy="193" r="8" className="geo-node geo-node-strong geo-pulse" />
      <circle cx="270" cy="198" r="7" className="geo-node geo-node-soft geo-pulse-delay" />
      <circle cx="422" cy="252" r="8" className="geo-node geo-node-strong geo-pulse-slower" />
      <circle cx="154" cy="348" r="6" className="geo-node geo-node-soft geo-pulse-delay" />
      <circle cx="424" cy="356" r="7" className="geo-node geo-node-strong geo-pulse" />
    </svg>
  );
}

export function AboutNetworkIllustration() {
  return (
    <svg
      viewBox="0 0 440 440"
      className="geo-illustration geo-illustration-about"
      role="img"
      aria-label="Abstract international network illustration"
    >
      <defs>
        <linearGradient id="networkStroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b9858f" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#d2b18f" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      <path d="M94 112L213 84L340 132L356 252L278 340L141 350L82 248Z" className="geo-outline geo-float" />
      <path d="M141 350L213 84" className="geo-line geo-line-soft" />
      <path d="M82 248L340 132" className="geo-line geo-line-soft" />
      <path d="M94 112L278 340" className="geo-line geo-line-soft" />
      <path d="M141 350L356 252" className="geo-line geo-line-faint" />

      <circle cx="94" cy="112" r="8" className="geo-node geo-node-soft geo-pulse" />
      <circle cx="213" cy="84" r="10" className="geo-node geo-node-strong geo-pulse-delay" />
      <circle cx="340" cy="132" r="8" className="geo-node geo-node-soft geo-pulse-slower" />
      <circle cx="356" cy="252" r="9" className="geo-node geo-node-strong geo-pulse" />
      <circle cx="278" cy="340" r="8" className="geo-node geo-node-soft geo-pulse-delay" />
      <circle cx="141" cy="350" r="9" className="geo-node geo-node-strong geo-pulse-slower" />
      <circle cx="82" cy="248" r="7" className="geo-node geo-node-soft geo-pulse" />

      <path d="M132 205C174 168 226 160 279 181" className="geo-line geo-line-strong geo-draw-delay" />
      <path d="M175 286C218 264 256 262 301 281" className="geo-line geo-line-soft geo-draw-slower" />
    </svg>
  );
}

