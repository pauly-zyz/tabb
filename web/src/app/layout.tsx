import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";
import { Providers } from "./providers";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "Tabb — Put it on the tab. Your yield pays it back.",
  description:
    "Revenue-backed credit for AI agents on Robinhood Chain and Elysium. Small tabs backed by stake, repaid automatically from income.",
};

export const viewport: Viewport = { themeColor: "#06050c", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        <Providers>
          <Nav />
          <main className="mx-auto max-w-6xl px-4 pb-32 pt-6 lg:pb-16">{children}</main>
          <footer className="mx-auto hidden max-w-6xl items-center justify-between border-t border-white/[0.06] px-4 py-8 text-xs text-zinc-600 lg:flex">
            <span>Tabb · revenue-backed credit for AI agents</span>
            <span>Internal security review only — not an independent audit. Experimental software, not financial advice.</span>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
