import { planOrgCompletion, type OrgMembershipSummary } from "@/lib/onboarding/orgCompletion";

export type OrgCompletionDeps = {
  getActiveOrgId: () => string | null;
  listMemberships: () => Promise<OrgMembershipSummary[]>;
  getPendingOrgName: () => string | null;
  createOrganization: (name: string) => Promise<{ id: string; name: string }>;
  setActiveOrganization: (orgId: string) => Promise<void>;
  clearPendingOrgName: (createdOrgId?: string) => Promise<void>;
};

export type OrgCompletionResult =
  | { ok: true; orgId: string; orgName: string; created: boolean }
  | { ok: false; reason: "need_name" | "create_failed"; message: string; pendingName: string };

/**
 * Idempotent workspace setup after email verification.
 * Activates an existing membership when present; otherwise creates from pendingOrgName.
 */
export async function executeOrgCompletion(deps: OrgCompletionDeps): Promise<OrgCompletionResult> {
  const memberships = await deps.listMemberships();
  const pendingOrgName = deps.getPendingOrgName();
  const plan = planOrgCompletion({
    activeOrgId: deps.getActiveOrgId(),
    memberships,
    pendingOrgName,
  });

  if (plan.action === "done") {
    const name =
      memberships.find((m) => m.id === plan.orgId)?.name ?? pendingOrgName ?? "Workspace";
    await deps.clearPendingOrgName(plan.orgId);
    return { ok: true, orgId: plan.orgId, orgName: name, created: false };
  }

  if (plan.action === "activate") {
    await deps.setActiveOrganization(plan.orgId);
    await deps.clearPendingOrgName(plan.orgId);
    return { ok: true, orgId: plan.orgId, orgName: plan.name, created: false };
  }

  if (plan.action === "need_name") {
    return {
      ok: false,
      reason: "need_name",
      message: "We still need your organization name to finish setup.",
      pendingName: "",
    };
  }

  try {
    const org = await deps.createOrganization(plan.name);
    await deps.setActiveOrganization(org.id);
    await deps.clearPendingOrgName(org.id);
    return { ok: true, orgId: org.id, orgName: org.name, created: true };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "We could not create the organization. Try again.";
    return {
      ok: false,
      reason: "create_failed",
      message,
      pendingName: plan.name,
    };
  }
}
