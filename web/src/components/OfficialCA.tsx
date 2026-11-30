"use client";

import { useState } from "react";
import { OFFICIAL_TOKEN } from "@/lib/chains";

/** Official $TABB contract address with a copy button. */
export function OfficialCA({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const a = OFFICIAL_TOKEN.address;
  async function copy() {
    try {
      await navigator.clipboard.writeText(a);
    } catch {
      const t = document.createElement("textarea");
      t.value = a;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }
  return (
    <div
      className={`glass ring-gradient flex max-w-full items-center gap-3 rounded-2xl ${compact ? "px-3 py-2" : "px-4 py-3"}`}
    >
      <div className="min-w-0">
        <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
          Official CA · ${OFFICIAL_TOKEN.symbol} · {OFFICIAL_TOKEN.network}
        </div>
        <div className="mt-0.5 font-mono text-xs text-zinc-100 sm:text-sm">
          <span className="hidden break-all md:inline">{a}</span>
          <span className="md:hidden">
            {a.slice(0, 10)}…{a.slice(-8)}
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy official contract address"
        className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
          copied
            ? "bg-aqua-400/15 text-aqua-300 ring-1 ring-aqua-400/40"
            : "bg-gradient-to-r from-tab-600 to-aqua-500 text-white shadow-glow hover:brightness-110"
        }`}
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}
