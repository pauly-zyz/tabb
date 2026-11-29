"use client";

import { activeChain, SELECTABLE, selectNetwork } from "@/lib/chains";

/** Picks the network the app targets (Robinhood Chain by default, or Elysium). Hidden on testnet/local builds. */
export function NetworkSwitcher() {
  if (!SELECTABLE.some((c) => c.id === activeChain.id)) return null;
  return (
    <label className="relative">
      <span className="sr-only">Network</span>
      <select
        aria-label="Network"
        value={activeChain.id}
        onChange={(e) => selectNetwork(Number(e.target.value))}
        className="h-[38px] cursor-pointer rounded-xl border border-white/10 bg-white/[0.04] px-2.5 text-sm text-zinc-200 outline-none transition hover:border-tab-400/40 focus:border-tab-400/70"
      >
        {SELECTABLE.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name.replace(/ Chain$/, "")}
          </option>
        ))}
      </select>
    </label>
  );
}
