import Link from "next/link";

type LogoProps = {
  inverted?: boolean;
};

export function Logo({ inverted = false }: LogoProps) {
  const tile = inverted ? "#FFFFFF" : "#2563EB";
  const house = inverted ? "#1E3A8A" : "#FFFFFF";
  const simpli = inverted ? "#FFFFFF" : "#1E3A8A";
  const sold = inverted ? "#93C5FD" : "#2563EB";

  return (
    <Link
      href="/"
      className="flex shrink-0 items-center"
      aria-label="SimpliSold home"
    >
      {/* Official v3.1 lockup geometry and Inter ExtraBold wordmark. */}
      <svg
        viewBox="0 0 280 64"
        width="140"
        height="32"
        fill="none"
        role="img"
        aria-hidden="true"
        className="h-8 w-auto min-w-[120px] sm:h-10"
      >
        <rect x="4" y="6" width="52" height="52" rx="13" fill={tile} />
        <path
          d="M30 17.5L16.5 29V44.5C16.5 45.4 17.2 46.1 18.1 46.1H25.7V36.9C25.7 36 26.4 35.3 27.3 35.3H32.7C33.6 35.3 34.3 36 34.3 36.9V46.1H41.9C42.8 46.1 43.5 45.4 43.5 44.5V29L30 17.5Z"
          fill={house}
        />
        <text
          x="70"
          y="44"
          fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
          fontWeight="800"
          fontSize="35"
          letterSpacing="-0.9"
        >
          <tspan fill={simpli}>Simpli</tspan>
          <tspan fill={sold}>Sold</tspan>
        </text>
      </svg>
    </Link>
  );
}
