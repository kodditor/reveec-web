import { OrganizationSwitcher, UserButton } from "@clerk/react";
import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { MockBanner } from "@/components/MockBanner";
import { buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import config from "@/config";
import { useRouterAuth } from "@/lib/auth/AuthProvider";

export function AppShell({ children }: { children: ReactNode }) {
  const auth = useRouterAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAuthPage =
    pathname.startsWith("/sign-in") ||
    pathname.startsWith("/sign-up") ||
    pathname.startsWith("/get-started") ||
    pathname === "/org";

  return (
    <div className="min-h-screen bg-paper text-ink">
      <MockBanner />
      <header className="border-b border-hairline bg-surface">
        <Container className="flex items-center justify-between gap-4 py-3">
          <Link to="/app" className="flex items-baseline gap-2 no-underline">
            <span className="font-display text-h3 text-ink">{config.app.name}</span>
            <span className="hidden text-caption tracking-[0.14em] text-muted uppercase sm:inline">
              USMCA qualification
            </span>
          </Link>
          {!isAuthPage ? (
            <nav className="flex items-center gap-3 text-small sm:gap-4">
              <Link
                to="/app"
                className="text-muted no-underline hover:text-ink [&.active]:text-ink [&.active]:underline [&.active]:underline-offset-4"
              >
                Workspace
              </Link>
              <Link to="/app/upload" className={buttonClass({ variant: "primary", size: "sm" })}>
                Upload
              </Link>
              {config.features.authBypass ? (
                <span className="hidden text-caption text-muted sm:inline">
                  Org: {auth.orgSlug ?? "bypass"}
                </span>
              ) : (
                <>
                  <OrganizationSwitcher
                    hidePersonal
                    afterSelectOrganizationUrl="/app"
                    afterCreateOrganizationUrl="/app"
                  />
                  <UserButton />
                </>
              )}
            </nav>
          ) : null}
        </Container>
      </header>
      <main>
        <Container className="py-8">{children}</Container>
      </main>
    </div>
  );
}
