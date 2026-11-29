"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ConnectButton } from "./ConnectButton";
import { NetworkSwitcher } from "./NetworkSwitcher";
import { Logo } from "./Logo";
import { XLink } from "./XLink";

const LINKS = [
  { href: "/lend/", label: "Lend", icon: "◎" },
  { href: "/agents/", label: "Open a Tab", icon: "＋" },
  { href: "/tabs/", label: "My Tabs", icon: "▤" },
  { href: "/risk/", label: "Risk", icon: "⚑" },
  { href: "/yield/", label: "Yield", icon: "✦" },
];

export function Nav() {
  const path = usePathname();
  const active = (href: string) => path === href || path === href.slice(0, -1);
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-ink-950/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <Link href="/" aria-label="Tabb home" className="shrink-0">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.03] p-1 lg:flex">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-3.5 py-1.5 text-sm transition ${
                  active(l.href)
                    ? "bg-gradient-to-r from-tab-600/80 to-aqua-500/60 text-white shadow-glow"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <XLink className="hidden sm:grid" />
            <NetworkSwitcher />
            <ConnectButton />
          </div>
        </div>
      </header>
      <nav className="fixed inset-x-3 bottom-3 z-30 rounded-2xl border border-white/10 bg-ink-900/85 shadow-card backdrop-blur-xl lg:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`flex flex-col items-center gap-0.5 py-2.5 text-[11px] transition ${
                active(l.href) ? "text-tab-300" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              <span
                className={`grid h-7 w-7 place-items-center rounded-lg text-sm leading-none ${
                  active(l.href) ? "bg-gradient-to-br from-tab-500 to-aqua-500 text-white shadow-glow" : ""
                }`}
              >
                {l.icon}
              </span>
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
