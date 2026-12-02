import { useId } from "react";

/** Single-stroke "t" path that flows into a "b" bowl — the tabb monogram (t·b): a tab that closes on itself. */
export const MONOGRAM_PATH = "M15.5 26.5h13.5M29 14.5v24a9.75 9.75 0 1 0 9.75-9.75H35.5";

/** Tabb mark: obsidian tile, soft violet glow, gradient hairline border and the gradient t·b monogram. */
export function LogoMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`s${id}`} x1="16" y1="12" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f3e8ff" />
          <stop offset="0.42" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
        <linearGradient id={`b${id}`} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c4b5fd" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#7c3aed" stopOpacity="0.2" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id={`g${id}`} cx="30" cy="16" r="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7c3aed" stopOpacity="0.42" />
          <stop offset="0.6" stopColor="#7c3aed" stopOpacity="0.06" />
          <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="17" fill="#0d0b1a" />
      <rect x="2" y="2" width="60" height="60" rx="17" fill={`url(#g${id})`} />
      <rect x="2.5" y="2.5" width="59" height="59" rx="16.5" fill="none" stroke={`url(#b${id})`} />
      <path
        d={MONOGRAM_PATH}
        stroke={`url(#s${id})`}
        strokeWidth="5.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={size} />
      <span className="font-display text-xl font-bold tracking-tight text-white">tabb</span>
    </span>
  );
}
