import { SOCIAL } from "@/lib/chains";

/** Link to Tabb on X (x.com/Tabbcredit). */
export function XLink({ className = "", label = false }: { className?: string; label?: boolean }) {
  return (
    <a
      href={SOCIAL.x}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Tabb on X (${SOCIAL.xHandle})`}
      title={`Follow ${SOCIAL.xHandle} on X`}
      className={`${label ? "inline-flex items-center gap-2 px-3" : "grid w-[38px] place-items-center"} h-[38px] rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:border-tab-400/40 hover:text-white ${className}`}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
      {label && <span className="text-sm font-medium">{SOCIAL.xHandle}</span>}
    </a>
  );
}
