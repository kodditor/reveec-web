import { describe, expect, it, vi } from "vitest";
import { executeOrgCompletion } from "@/lib/onboarding/executeOrgCompletion";
import { isIdentifierExistsError, planOrgCompletion } from "@/lib/onboarding/orgCompletion";

describe("planOrgCompletion", () => {
  it("is done when an org is already active", () => {
    expect(
      planOrgCompletion({
        activeOrgId: "org_1",
        memberships: [{ id: "org_1", name: "Pacific" }],
        pendingOrgName: "Ignored",
      }),
    ).toEqual({ action: "done", orgId: "org_1" });
  });

  it("activates an existing membership instead of creating", () => {
    expect(
      planOrgCompletion({
        activeOrgId: null,
        memberships: [{ id: "org_2", name: "Harbor Brokers" }],
        pendingOrgName: "Should Not Create",
      }),
    ).toEqual({ action: "activate", orgId: "org_2", name: "Harbor Brokers" });
  });

  it("creates from pending name when the user has no orgs", () => {
    expect(
      planOrgCompletion({
        activeOrgId: null,
        memberships: [],
        pendingOrgName: "  New Firm  ",
      }),
    ).toEqual({ action: "create", name: "New Firm" });
  });

  it("asks for a name when nothing is available", () => {
    expect(
      planOrgCompletion({
        activeOrgId: null,
        memberships: [],
        pendingOrgName: null,
      }),
    ).toEqual({ action: "need_name" });
  });
});

describe("executeOrgCompletion", () => {
  it("activates idempotently without creating", async () => {
    const createOrganization = vi.fn();
    const setActiveOrganization = vi.fn();
    const clearPendingOrgName = vi.fn();

    const result = await executeOrgCompletion({
      getActiveOrgId: () => null,
      listMemberships: async () => [{ id: "org_9", name: "Existing" }],
      getPendingOrgName: () => "Pending",
      createOrganization,
      setActiveOrganization,
      clearPendingOrgName,
    });

    expect(result).toEqual({
      ok: true,
      orgId: "org_9",
      orgName: "Existing",
      created: false,
    });
    expect(createOrganization).not.toHaveBeenCalled();
    expect(setActiveOrganization).toHaveBeenCalledWith("org_9");
    expect(clearPendingOrgName).toHaveBeenCalledWith("org_9");
  });

  it("returns a retryable failure when create throws", async () => {
    const result = await executeOrgCompletion({
      getActiveOrgId: () => null,
      listMemberships: async () => [],
      getPendingOrgName: () => "Retry Firm",
      createOrganization: async () => {
        throw new Error("Clerk unavailable");
      },
      setActiveOrganization: async () => {},
      clearPendingOrgName: async () => {},
    });

    expect(result).toEqual({
      ok: false,
      reason: "create_failed",
      message: "Clerk unavailable",
      pendingName: "Retry Firm",
    });
  });
});

describe("isIdentifierExistsError", () => {
  it("detects Clerk identifier-exists codes", () => {
    expect(isIdentifierExistsError({ errors: [{ code: "form_identifier_exists" }] })).toBe(true);
    expect(isIdentifierExistsError({ errors: [{ code: "other" }] })).toBe(false);
  });
});
