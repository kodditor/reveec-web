import { createRouter } from "@tanstack/react-router";
import type { AuthContextValue } from "@/lib/auth/types";
import { routeTree } from "./routeTree.gen";

export type RouterContext = {
  auth: AuthContextValue;
};

export function createAppRouter() {
  return createRouter({
    routeTree,
    context: {
      auth: undefined!,
    } satisfies RouterContext,
    defaultPreload: "intent",
  });
}

export type AppRouter = ReturnType<typeof createAppRouter>;

declare module "@tanstack/react-router" {
  interface Register {
    router: AppRouter;
  }
}
