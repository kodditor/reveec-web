import { createFileRoute, redirect } from "@tanstack/react-router";

/** Legacy path — custom onboarding lives at `/get-started`. */
export const Route = createFileRoute("/sign-up")({
  beforeLoad: () => {
    throw redirect({ to: "/get-started" });
  },
  component: () => null,
});
