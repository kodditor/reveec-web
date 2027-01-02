import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, createRootRouteWithContext, useRouterState } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import type { RouterContext } from "@/router";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
});

function isBarePath(pathname: string) {
  return (
    pathname === "/" ||
    pathname.startsWith("/free-dossier") ||
    pathname.startsWith("/design") ||
    pathname.startsWith("/get-started")
  );
}

function RootLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const bare = isBarePath(pathname);

  return (
    <QueryClientProvider client={queryClient}>
      {bare ? (
        <Outlet />
      ) : (
        <AppShell>
          <Outlet />
        </AppShell>
      )}
    </QueryClientProvider>
  );
}
