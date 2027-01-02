export type OrgMembershipSummary = {
  id: string;
  name: string;
};

export type OrgCompletionInput = {
  /** Currently active Clerk organization id, if any. */
  activeOrgId: string | null;
  /** Organizations the user already belongs to. */
  memberships: OrgMembershipSummary[];
  /** Pending name from sign-up unsafeMetadata. */
  pendingOrgName: string | null;
};

export type OrgCompletionPlan =
  | { action: "done"; orgId: string }
  | { action: "activate"; orgId: string; name: string }
  | { action: "create"; name: string }
  | { action: "need_name" };

/**
 * Pure planner for post-verify workspace setup.
 * Idempotent: existing memberships win over creating a duplicate org.
 */
export function planOrgCompletion(input: OrgCompletionInput): OrgCompletionPlan {
  if (input.activeOrgId) {
    return { action: "done", orgId: input.activeOrgId };
  }

  if (input.memberships.length > 0) {
    const first = input.memberships[0]!;
    return { action: "activate", orgId: first.id, name: first.name };
  }

  const name = input.pendingOrgName?.trim() ?? "";
  if (name.length >= 2) {
    return { action: "create", name };
  }

  return { action: "need_name" };
}

export function clerkErrorCode(err: unknown): string | null {
  if (!err || typeof err !== "object") return null;
  const errors = (err as { errors?: Array<{ code?: string }> }).errors;
  return errors?.[0]?.code ?? null;
}

export function clerkErrorMessage(err: unknown, fallback = "Something went wrong."): string {
  if (!err || typeof err !== "object") return fallback;
  const errors = (err as { errors?: Array<{ longMessage?: string; message?: string }> }).errors;
  return errors?.[0]?.longMessage || errors?.[0]?.message || fallback;
}

export function isIdentifierExistsError(err: unknown): boolean {
  const code = clerkErrorCode(err);
  return (
    code === "form_identifier_exists" ||
    code === "identifier_already_signed_up" ||
    code === "form_identifier_exists__email_address"
  );
}
