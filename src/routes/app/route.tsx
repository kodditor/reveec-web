import { Outlet, createFileRoute } from "@tanstack/react-router";
import { requireActiveOrg } from "@/lib/auth/guards";

/** Clerk-guarded broker workspace namespace under `/app`. */
export const Route = createFileRoute("/app")({
  beforeLoad: ({ context }) => {
    requireActiveOrg(context.auth);
  },
  component: () => <Outlet />,
});
