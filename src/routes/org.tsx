import { CreateOrganization, OrganizationList } from "@clerk/react";
import { Link, createFileRoute } from "@tanstack/react-router";
import config from "@/config";
import { requireSignedIn } from "@/lib/auth/guards";

export const Route = createFileRoute("/org")({
  beforeLoad: ({ context }) => {
    requireSignedIn(context.auth);
    if (context.auth.orgId && !context.auth.authBypass) {
      // Already has an active org — workspace home will load.
    }
  },
  component: OrgPage,
});

function OrgPage() {
  if (config.features.authBypass) {
    return (
      <div className="mx-auto max-w-xl space-y-4">
        <h1 className="font-display text-3xl">Organization (bypass)</h1>
        <p className="text-stone-600">
          Using mock org <code>pacific-customs</code>.{" "}
          <Link to="/" className="underline">
            Continue to workspace
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 lg:flex-row lg:items-start">
      <div className="flex-1 space-y-3">
        <h1 className="font-display text-3xl">Choose broker firm</h1>
        <p className="text-stone-600">
          Each Clerk Organization is a broker workspace. An active organization is required before
          opening client SKUs.
        </p>
        <OrganizationList
          hidePersonal
          afterCreateOrganizationUrl="/"
          afterSelectOrganizationUrl="/"
        />
      </div>
      <div className="flex-1 space-y-3">
        <h2 className="font-display text-xl">Create organization</h2>
        <CreateOrganization afterCreateOrganizationUrl="/" skipInvitationScreen />
      </div>
    </div>
  );
}
