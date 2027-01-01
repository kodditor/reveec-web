import { SignUp } from "@clerk/react";
import { createFileRoute } from "@tanstack/react-router";
import config from "@/config";
import { redirectIfAuthenticated } from "@/lib/auth/guards";

export const Route = createFileRoute("/sign-up")({
  beforeLoad: ({ context }) => {
    redirectIfAuthenticated(context.auth);
  },
  component: SignUpPage,
});

function SignUpPage() {
  if (config.features.authBypass) {
    return (
      <div className="mx-auto max-w-lg space-y-3 rounded-lg border border-stone-300/80 bg-white/80 p-6">
        <h1 className="font-display text-3xl">Sign up bypassed</h1>
        <p className="text-stone-600">Auth bypass is enabled for local/mock development.</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center py-8">
      <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" forceRedirectUrl="/org" />
    </div>
  );
}
