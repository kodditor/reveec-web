import { SignIn } from "@clerk/react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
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
      <Container className="mx-auto max-w-lg space-y-4 py-12">
        <h1 className="font-display text-h1">Sign in bypassed</h1>
        <p className="text-muted">
          Mock/auth-bypass mode is on. Set <code>VITE_CLERK_PUBLISHABLE_KEY</code> and{" "}
          <code>VITE_AUTH_BYPASS=false</code> to use Clerk email magic-link.
        </p>
        <p className="text-small text-muted">
          New here?{" "}
          <Link className={buttonClass({ variant: "link" })} to="/get-started">
            Get started
          </Link>{" "}
          (mock flow is clickable).
        </p>
      </Container>
    );
  }

  return (
    <div className="min-h-screen bg-paper py-10">
      <Container className="flex flex-col items-center gap-4">
        <SignIn
          routing="path"
          path="/sign-in"
          signUpUrl="/get-started"
          forceRedirectUrl="/app"
          fallbackRedirectUrl="/get-started"
        />
        <p className="text-small text-muted">
          New here?{" "}
          <Link className={buttonClass({ variant: "link" })} to="/get-started">
            Get started
          </Link>
        </p>
      </Container>
    </div>
  );
}
