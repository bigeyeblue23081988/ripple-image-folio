import logo from "@/assets/house/logo-blue.png";

/**
 * The logo, with an eyelid over the eye in the B. It blinks twice shortly after
 * loading and once more on hover. Coordinates are pixels of the logo file.
 */
export function BlinkingLogo({ className = "" }: { className?: string }) {
  return (
    <span className="relative block">
      <img src={logo} alt="Bigeye Blue" className={`block w-auto ${className}`} />
      <svg
        aria-hidden
        viewBox="0 0 930 382"
        className="logo-eye pointer-events-none absolute inset-0 h-full w-full"
      >
        <rect className="logo-lid" x="8" y="30" width="116" height="122" fill="hsl(var(--ink))" />
        <path
          className="logo-lash"
          d="M18 88Q66 130 114 88"
          fill="none"
          stroke="hsl(var(--background))"
          strokeWidth="11"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
