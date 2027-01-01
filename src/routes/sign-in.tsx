import { SignIn } from "@clerk/react";
import { createFileRoute } from "@tanstack/react-router";
import config from "@/config";
import { redirectIfAuthenticated } from "@/lib/auth/guards";

export const Route = createFileRoute("/sign-in")({
  beforeLoad: ({ context }) => {
    redirectIfAuthenticated(context.auth);
  },
  component: SignInPage,
});

function SignInPage() {
  if (config.features.authBypass) {
    return (
      <div className="mx-auto max-w-lg space-y-3 rounded-lg border border-stone-300/80 bg-white/80 p-6">
        <h1 className="font-display text-3xl">Sign in bypassed</h1>
        <p className="text-stone-600">
          Mock/auth-bypass mode is on. Set <code>VITE_CLERK_PUBLISHABLE_KEY</code> and{" "}
          <code>VITE_AUTH_BYPASS=false</code> to use Clerk email magic-link.
        </p>
      </div>
    );
  }

  return (
    <div className="flex justify-center py-8">
      <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" forceRedirectUrl="/app" />
    </div>
  );
}
