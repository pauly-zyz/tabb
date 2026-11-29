import { useId } from "react";

/**
 * Tabb mark: a receipt ("the tab") inside an aurora tile, with a looping arrow that closes the tab — revenue
 * flowing back to repay it.
 */
export function LogoMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`g${id}`} x1="6" y1="4" x2="60" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a78bfa" />
          <stop offset="0.55" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="18" fill={`url(#g${id})`} />
      <rect x="2" y="2" width="60" height="60" rx="18" fill={`url(#s${id})`} />
      {/* receipt with torn edge */}
      <path
        d="M21 15h18a4 4 0 0 1 4 4v28.5l-3.5-2.5-3.5 2.5-3.5-2.5-3.5 2.5-3.5-2.5-3.5 2.5-3.5-2.5V19a4 4 0 0 1 4-4Z"
        fill="#fff"
      />
      <rect x="23" y="22" width="14" height="3" rx="1.5" fill="#7c3aed" />
      <rect x="23" y="29" width="9" height="3" rx="1.5" fill="#a78bfa" />
      {/* loop arrow: revenue pays it back */}
      <circle cx="42" cy="41" r="10.5" fill="#06050c" />
      <path d="M48.2 41a6.2 6.2 0 1 1-6.2-6.2" fill="none" stroke="#67e8f9" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M39.6 31.9 42.6 34.8 39.6 37.7" fill="none" stroke="#67e8f9" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2">
      <LogoMark size={size} />
      <span className="font-display text-xl font-bold tracking-tight text-white">
        tab<span className="text-gradient">b</span>
      </span>
    </span>
  );
}
