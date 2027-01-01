import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { MockBanner } from "@/components/MockBanner";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#f7f3ea_0%,_#efe7d8_42%,_#e4ecf2_100%)] text-stone-900">
      <MockBanner />
      <header className="border-b border-stone-900/10 bg-[#0f2a2e]/[0.92] text-[#f4efe4] backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="group flex items-baseline gap-2 no-underline">
            <span className="font-display text-2xl tracking-tight text-[#f4efe4]">Reveec</span>
            <span className="hidden text-xs tracking-[0.18em] text-[#9db8b4] uppercase sm:inline">
              USMCA qualification
            </span>
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link
              to="/"
              className="text-[#d7e4e1] no-underline hover:text-white [&.active]:text-white [&.active]:underline [&.active]:underline-offset-4"
            >
              Workspace
            </Link>
            <Link
              to="/upload"
              className="rounded-md bg-[#c4a35a] px-3 py-1.5 font-medium text-[#132428] no-underline hover:bg-[#d4b56a]"
            >
              Upload
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
