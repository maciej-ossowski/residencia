type ResidenciaLogoProps = {
  className?: string;
  title?: string;
};

export function ResidenciaLogo({
  className,
  title = "Residencia logo"
}: ResidenciaLogoProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      role="img"
      aria-label={title}
      fill="none"
    >
      <path
        d="M30 80V40L54 20L77 40V80"
        className="brand-logo-line brand-logo-shadow"
      />
      <path
        d="M20 80V36L48 14L76 36V80"
        className="brand-logo-line brand-logo-house"
      />
      <path
        d="M40 80V58H56V80"
        className="brand-logo-line brand-logo-door"
      />
      <path
        d="M48 80V63"
        className="brand-logo-line brand-logo-route"
      />
    </svg>
  );
}
