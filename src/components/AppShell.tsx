import { OrganizationSwitcher, UserButton } from "@clerk/react";
import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { MockBanner } from "@/components/MockBanner";
import config from "@/config";
import { useRouterAuth } from "@/lib/auth/AuthProvider";

export function AppShell({ children }: { children: ReactNode }) {
  const auth = useRouterAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAuthPage =
    pathname.startsWith("/sign-in") || pathname.startsWith("/sign-up") || pathname === "/org";

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#f7f3ea_0%,_#efe7d8_42%,_#e4ecf2_100%)] text-stone-900">
      <MockBanner />
      <header className="border-b border-stone-900/10 bg-[#0f2a2e]/[0.92] text-[#f4efe4] backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/app" className="group flex items-baseline gap-2 no-underline">
            <span className="font-display text-2xl tracking-tight text-[#f4efe4]">
              {config.app.name}
            </span>
            <span className="hidden text-xs tracking-[0.18em] text-[#9db8b4] uppercase sm:inline">
              USMCA qualification
            </span>
          </Link>
          {!isAuthPage ? (
            <nav className="flex items-center gap-3 text-sm sm:gap-4">
              <Link
                to="/app"
                className="text-[#d7e4e1] no-underline hover:text-white [&.active]:text-white [&.active]:underline [&.active]:underline-offset-4"
              >
                Workspace
              </Link>
              <Link
                to="/app/upload"
                className="rounded-md bg-[#c4a35a] px-3 py-1.5 font-medium text-[#132428] no-underline hover:bg-[#d4b56a]"
              >
                Upload
              </Link>
              {config.features.authBypass ? (
                <span className="hidden text-xs text-[#9db8b4] sm:inline">
                  Org: {auth.orgSlug ?? "bypass"}
                </span>
              ) : (
                <>
                  <OrganizationSwitcher
                    hidePersonal
                    afterSelectOrganizationUrl="/app"
                    afterCreateOrganizationUrl="/app"
                    appearance={{
                      elements: {
                        rootBox: "flex items-center",
                        organizationSwitcherTrigger: "text-[#f4efe4]",
                      },
                    }}
                  />
                  <UserButton />
                </>
              )}
            </nav>
          ) : null}
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
