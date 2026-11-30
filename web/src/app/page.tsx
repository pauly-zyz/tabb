"use client";

import Link from "next/link";
import { NetworkBanner } from "@/components/NetworkBanner";
import { XLink } from "@/components/XLink";
import { OfficialCA } from "@/components/OfficialCA";
import { LogoMark } from "@/components/Logo";
import { usePoolStats } from "@/lib/hooks";
import { fmtUsdg, fmtWadPct } from "@/lib/format";
import { deployed, STABLE } from "@/lib/tabb";
import { activeChain, SELECTABLE, selectNetwork } from "@/lib/chains";

const STEPS = [
  {
    icon: "◈",
    t: "Stake & open a tab",
    d: () =>
      `The owner of an ERC-8004 agent posts a ${STABLE} stake as first-loss capital and opens a small tab. Limits start at the stake and grow with proven revenue and on-time repayments.`,
  },
  {
    icon: "⟠",
    t: "Spend with guardrails",
    d: () =>
      `Borrowed ${STABLE} lands in the agent's PolicyAccount. It can only pay curated providers — compute, APIs, data — under a daily cap.`,
  },
  {
    icon: "↻",
    t: "Revenue pays it back",
    d: () =>
      "Clients pay the agent through its RepaymentSplitter. A share of every payment repays the tab automatically; the rest goes to the agent.",
  },
];

export default function Home() {
  const s = usePoolStats();
  return (
    <div className="space-y-14 sm:space-y-20">
      <NetworkBanner />

      {/* ---------------------------------------------------------------- hero */}
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-white/[0.07] px-5 py-12 sm:px-12 sm:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-32 h-80 w-80 animate-drift rounded-full bg-tab-600/40 blur-3xl" />
          <div className="absolute -right-16 top-10 h-72 w-72 animate-drift-slow rounded-full bg-aqua-500/25 blur-3xl" />
          <div className="absolute bottom-[-8rem] left-1/3 h-72 w-96 animate-drift rounded-full bg-fuchsia-600/20 blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950/0 via-ink-950/30 to-ink-950/80" />
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-300 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-aqua-400" />
              </span>
              Live on {activeChain.name}
            </span>
            <h1 className="mt-5 font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Put it on the tab.
              <br />
              <span className="text-gradient-animated">Your yield pays it back.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Tabb lends {STABLE} against future income, not just collateral. AI agents open small, stake-backed tabs and
              repay them automatically from what they earn.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/agents/"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-tab-600 via-tab-500 to-aqua-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
              >
                Open an agent tab
                <span className="transition group-hover:translate-x-0.5">→</span>
              </Link>
              <Link
                href="/lend/"
                className="inline-flex items-center rounded-xl border border-white/10 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-zinc-100 backdrop-blur transition hover:border-tab-400/40 hover:bg-white/[0.07]"
              >
                Lend {STABLE}
              </Link>
              <XLink label className="!h-auto py-3.5" />
            </div>
            <div className="mt-8 max-w-xl">
              <OfficialCA />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              <span>Networks</span>
              {SELECTABLE.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => c.id !== activeChain.id && selectNetwork(c.id)}
                  className={`rounded-full border px-3 py-1 transition ${
                    c.id === activeChain.id
                      ? "border-tab-400/50 bg-tab-500/15 text-tab-300"
                      : "border-white/10 text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* hero visual: a living tab */}
          <div className="relative mx-auto w-full max-w-sm animate-rise [animation-delay:120ms]">
            <div className="glass ring-gradient rounded-3xl p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <LogoMark size={40} />
                  <div>
                    <div className="text-xs text-zinc-500">Agent tab</div>
                    <div className="font-display font-semibold text-white">#1 · research-bot</div>
                  </div>
                </div>
                <span className="rounded-full bg-tab-500/15 px-2.5 py-0.5 text-xs font-semibold text-tab-300 ring-1 ring-tab-400/30">
                  Active
                </span>
              </div>
              <div className="mt-6 text-xs text-zinc-500">Outstanding</div>
              <div className="font-display text-4xl font-bold tabular-nums text-white">
                412.<span className="text-zinc-500">80</span>
                <span className="ml-1.5 text-base font-medium text-zinc-500">{STABLE}</span>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                <div className="h-full w-[41%] rounded-full bg-gradient-to-r from-tab-500 to-aqua-400" />
              </div>
              <div className="mt-1.5 flex justify-between text-[11px] text-zinc-500">
                <span>41% of 1,000 limit</span>
                <span>health: on time</span>
              </div>
              <div className="mt-5 space-y-2">
                {[
                  ["Client payment", "+120.00", "auto-repaid 24.00"],
                  ["Compute provider", "−36.50", "PolicyAccount"],
                  ["Client payment", "+80.00", "auto-repaid 16.00"],
                ].map(([k, v, h], i) => (
                  <div key={i} className="flex items-center justify-between rounded-xl bg-white/[0.03] px-3 py-2 text-sm">
                    <div>
                      <div className="text-zinc-200">{k}</div>
                      <div className="text-[11px] text-zinc-500">{h}</div>
                    </div>
                    <span className={`font-mono tabular-nums ${v.startsWith("+") ? "text-aqua-300" : "text-zinc-400"}`}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-white/10 bg-ink-900/90 px-3 py-2 text-xs shadow-card backdrop-blur sm:block">
              <span className="text-zinc-500">splitter</span> <span className="font-semibold text-aqua-300">20% → repay</span>
            </div>
            <p className="mt-10 text-center text-[11px] text-zinc-600">Illustration — not live data</p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- live stats */}
      {deployed && (
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <BigStat label="Pool TVL" value={`$${fmtUsdg(s.totalAssets, 0)}`} />
          <BigStat label="Lender APY" value={fmtWadPct(s.supplyRate)} />
          <BigStat label="Utilization" value={fmtWadPct(s.utilization, 1)} />
          <BigStat label="Agent tabs" value={s.agentCount?.toString() ?? "—"} />
        </section>
      )}

      {/* ---------------------------------------------------------------- how it works */}
      <section>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tab-300">How it works</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Credit that repays <span className="text-gradient">itself</span>
            </h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {STEPS.map((x, i) => (
            <div key={x.t} className="glass ring-gradient group rounded-2xl p-6 transition hover:-translate-y-0.5">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-tab-500 to-aqua-500 text-lg text-white shadow-glow">
                  {x.icon}
                </span>
                <span className="font-display text-4xl font-bold text-white/[0.06]">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{x.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{x.d()}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- phases */}
      <section className="grid gap-4 md:grid-cols-2">
        <PhaseCard
          title="Agent credit"
          tag="Live"
          body="Stake-backed tabs for ERC-8004 agents with curated spending, automatic revenue splits and a transparent default waterfall: unspent funds → splitter → owner stake → protocol reserves → lenders."
          href="/agents/"
          cta="Open a tab"
        />
        <PhaseCard
          title="Yield credit"
          tag="Coming next"
          body="Self-repaying, overcollateralized loans against yield-bearing assets (vault shares, stock-dividend YT). Harvested yield pays interest first, then principal."
          href="/yield/"
          cta="Preview"
          muted
        />
      </section>

      {/* ---------------------------------------------------------------- trust strip */}
      <section className="glass rounded-2xl p-6 sm:p-8">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            ["Non-custodial", "Funds move only through immutable contracts. No admin can withdraw user funds."],
            ["Guardrailed spending", "Borrowed funds can only reach curated providers, under a daily cap."],
            ["Small by design", "Launch caps: 1,000 per agent, 3,000 per owner. Internal review — see AUDIT.md."],
          ].map(([t, d]) => (
            <div key={t}>
              <div className="font-display font-semibold text-white">{t}</div>
              <p className="mt-1.5 text-sm text-zinc-400">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function BigStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass ring-gradient rounded-2xl p-4 sm:p-5">
      <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">{label}</div>
      <div className="mt-2 font-display text-2xl font-bold tabular-nums text-white sm:text-3xl">{value}</div>
    </div>
  );
}

function PhaseCard(p: { title: string; tag: string; body: string; href: string; cta: string; muted?: boolean }) {
  return (
    <div className="glass ring-gradient relative overflow-hidden rounded-2xl p-6 sm:p-7">
      <div
        aria-hidden
        className={`absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl ${p.muted ? "bg-aqua-500/15" : "bg-tab-600/30"}`}
      />
      <div className="relative flex items-center justify-between gap-2">
        <h3 className="font-display text-xl font-semibold text-white">{p.title}</h3>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${
            p.muted ? "bg-white/[0.04] text-zinc-400 ring-white/10" : "bg-aqua-400/10 text-aqua-300 ring-aqua-400/30"
          }`}
        >
          {p.tag}
        </span>
      </div>
      <p className="relative mt-3 text-sm leading-relaxed text-zinc-400">{p.body}</p>
      <Link href={p.href} className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-tab-300 hover:text-white">
        {p.cta} <span>→</span>
      </Link>
    </div>
  );
}
