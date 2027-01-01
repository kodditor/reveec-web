import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/LandingPage";
import { landingCopy } from "@/content/landing";

export const Route = createFileRoute("/")({
  component: LandingRoute,
  head: () => ({
    meta: [
      { title: landingCopy.meta.title },
      { name: "description", content: landingCopy.meta.description },
    ],
  }),
});

function LandingRoute() {
  return <LandingPage />;
}
