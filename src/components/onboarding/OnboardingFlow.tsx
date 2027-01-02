import { useClerk, useOrganizationList, useUser } from "@clerk/react";
import { useSignIn, useSignUp } from "@clerk/react/legacy";
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { OnboardingShell } from "@/components/onboarding/OnboardingShell";
import type { OnboardingStepId } from "@/components/onboarding/StepIndicator";
import { Button, buttonClass } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Field";
import config from "@/config";
import { fetchMe } from "@/lib/api/client";
import { executeOrgCompletion } from "@/lib/onboarding/executeOrgCompletion";
import { clerkErrorMessage, isIdentifierExistsError } from "@/lib/onboarding/orgCompletion";
import {
  validateOnboardingDetails,
  type OnboardingDetails,
  type OnboardingFieldErrors,
} from "@/lib/onboarding/schema";

const RESEND_COOLDOWN_MS = 30_000;
const PENDING_ORG_KEY = "pendingOrgName";

type FlowMode = "details" | "check_inbox" | "workspace" | "workspace_retry" | "existing_email";

function focusTitle() {
  requestAnimationFrame(() => {
    document.getElementById("onboarding-title")?.focus();
  });
}

function verificationUrl(): string {
  return `${window.location.origin}/get-started/verify`;
}

function emptyDetails(): OnboardingDetails {
  return { orgName: "", firstName: "", lastName: "", email: "" };
}

/** Clickable mock path when Clerk is bypassed — for design review. */
export function MockOnboardingFlow({
  initialStep = "details",
  initialOrgName = "",
}: {
  initialStep?: FlowMode;
  initialOrgName?: string;
}) {
  const navigate = useNavigate();
  const [mode, setMode] = useState<FlowMode>(initialStep);
  const [values, setValues] = useState<OnboardingDetails>(() => ({
    ...emptyDetails(),
    orgName: initialOrgName,
  }));
  const [errors, setErrors] = useState<OnboardingFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [resendAt, setResendAt] = useState(0);
  const [busy, setBusy] = useState(false);
  const headingStep: OnboardingStepId =
    mode === "workspace" || mode === "workspace_retry"
      ? "workspace"
      : mode === "check_inbox" || mode === "existing_email"
        ? "verify"
        : "details";

  useEffect(() => {
    focusTitle();
  }, [mode]);

  async function onSubmitDetails(e: FormEvent) {
    e.preventDefault();
    const result = validateOnboardingDetails(values);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setFormError(null);
    setBusy(true);
    await new Promise((r) => setTimeout(r, 350));
    setBusy(false);
    setResendAt(Date.now() + RESEND_COOLDOWN_MS);
    setMode("check_inbox");
  }

  async function finishWorkspace(name = values.orgName) {
    setBusy(true);
    setFormError(null);
    await new Promise((r) => setTimeout(r, 700));
    if (!name.trim()) {
      setBusy(false);
      setMode("workspace_retry");
      setFormError("We still need your organization name to finish setup.");
      return;
    }
    setValues((v) => ({ ...v, orgName: name }));
    setMode("workspace");
    try {
      const me = await fetchMe();
      setValues((v) => ({ ...v, orgName: me.workspace.firmName || name }));
      await new Promise((r) => setTimeout(r, 500));
      setBusy(false);
      await navigate({ to: "/app" });
    } catch (err) {
      setBusy(false);
      setMode("workspace_retry");
      setFormError(
        err instanceof Error ? err.message : "Workspace is not ready yet. Try again in a moment.",
      );
    }
  }

  useEffect(() => {
    if (mode !== "check_inbox") return;
    const t = window.setTimeout(() => {
      setMode("workspace");
    }, 1600);
    return () => window.clearTimeout(t);
  }, [mode]);

  useEffect(() => {
    if (mode !== "workspace") return;
    let cancelled = false;
    const t = window.setTimeout(() => {
      void (async () => {
        try {
          const me = await fetchMe();
          if (cancelled) return;
          setValues((v) => ({ ...v, orgName: me.workspace.firmName || v.orgName }));
          await navigate({ to: "/app" });
        } catch {
          if (cancelled) return;
          setMode("workspace_retry");
          setFormError("Workspace is not ready yet. Try again in a moment.");
        }
      })();
    }, 900);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [mode, navigate]);

  return (
    <OnboardingShell
      step={headingStep}
      title={
        mode === "check_inbox"
          ? "Check your inbox"
          : mode === "existing_email"
            ? "Looks like you already have an account"
            : mode === "workspace" || mode === "workspace_retry"
              ? "Setting up your workspace"
              : "Get started"
      }
      subtitle={
        mode === "check_inbox"
          ? `We sent a sign-in link to ${values.email}. No passwords to remember.`
          : mode === "workspace"
            ? `Creating ${values.orgName || "your organization"}…`
            : mode === "workspace_retry"
              ? "One more detail and we’re ready."
              : mode === "existing_email"
                ? "We can send a sign-in link to that address instead."
                : "We'll send a sign-in link. No passwords to remember."
      }
      footer={
        mode === "details" ? (
          <p className="text-muted">
            Already have an account?{" "}
            <Link className={buttonClass({ variant: "link" })} to="/sign-in">
              Sign in
            </Link>
          </p>
        ) : (
          <p className="text-caption text-muted">Mock onboarding — Clerk key not configured.</p>
        )
      }
    >
      {mode === "details" || mode === "existing_email" ? (
        <DetailsForm
          values={values}
          errors={errors}
          formError={formError}
          busy={busy}
          existingEmail={mode === "existing_email"}
          onChange={setValues}
          onSubmit={onSubmitDetails}
          onSendSignInLink={async () => {
            setBusy(true);
            await new Promise((r) => setTimeout(r, 400));
            setBusy(false);
            setMode("check_inbox");
          }}
        />
      ) : null}

      {mode === "check_inbox" ? (
        <CheckInboxPanel
          email={values.email}
          resendAt={resendAt}
          busy={busy}
          onResend={async () => {
            setBusy(true);
            await new Promise((r) => setTimeout(r, 400));
            setResendAt(Date.now() + RESEND_COOLDOWN_MS);
            setBusy(false);
          }}
          onChangeEmail={() => setMode("details")}
        />
      ) : null}

      {mode === "workspace" ? <WorkspaceReadyPanel orgName={values.orgName} /> : null}

      {mode === "workspace_retry" ? (
        <WorkspaceRetryForm
          initialName={values.orgName}
          busy={busy}
          error={formError}
          onRetry={(name) => void finishWorkspace(name)}
        />
      ) : null}
    </OnboardingShell>
  );
}

export function ClerkOnboardingFlow({ startInWorkspace = false }: { startInWorkspace?: boolean }) {
  const navigate = useNavigate();
  const clerk = useClerk();
  const { isLoaded: signUpLoaded, signUp, setActive } = useSignUp();
  const { isLoaded: signInLoaded, signIn, setActive: setSignInActive } = useSignIn();
  const { user, isLoaded: userLoaded } = useUser();
  const {
    userMemberships,
    isLoaded: orgsLoaded,
    setActive: setOrgActive,
  } = useOrganizationList({
    userMemberships: { infinite: true },
  });

  const [mode, setMode] = useState<FlowMode>(startInWorkspace ? "workspace" : "details");
  const [values, setValues] = useState<OnboardingDetails>(emptyDetails);
  const [errors, setErrors] = useState<OnboardingFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [resendAt, setResendAt] = useState(0);
  const [busy, setBusy] = useState(false);
  const cancelFlowRef = useRef<(() => void) | null>(null);
  const workspaceStarted = useRef(false);
  const runOrgCompletionRef = useRef<(overrideName?: string) => Promise<void>>(async () => {});

  const headingStep: OnboardingStepId =
    mode === "workspace" || mode === "workspace_retry"
      ? "workspace"
      : mode === "check_inbox" || mode === "existing_email"
        ? "verify"
        : "details";

  useEffect(() => {
    focusTitle();
  }, [mode]);

  useEffect(() => {
    return () => {
      cancelFlowRef.current?.();
    };
  }, []);

  async function runOrgCompletion(overrideName?: string) {
    setMode("workspace");
    setBusy(true);
    setFormError(null);

    const pendingFromUser =
      typeof user?.unsafeMetadata?.[PENDING_ORG_KEY] === "string"
        ? String(user.unsafeMetadata[PENDING_ORG_KEY])
        : null;
    const pending = overrideName?.trim() || pendingFromUser || values.orgName || null;

    const result = await executeOrgCompletion({
      getActiveOrgId: () => clerk.organization?.id ?? null,
      listMemberships: async () =>
        (userMemberships?.data ?? []).map((m) => ({
          id: m.organization.id,
          name: m.organization.name,
        })),
      getPendingOrgName: () => pending,
      createOrganization: async (name) => {
        const org = await clerk.createOrganization({ name });
        return { id: org.id, name: org.name };
      },
      setActiveOrganization: async (orgId) => {
        if (setOrgActive) {
          await setOrgActive({ organization: orgId });
        } else {
          await clerk.setActive({ organization: orgId });
        }
      },
      clearPendingOrgName: async (createdOrgId) => {
        if (!user) return;
        const next = { ...(user.unsafeMetadata ?? {}) } as Record<string, unknown>;
        delete next[PENDING_ORG_KEY];
        if (createdOrgId) next.onboardingOrgId = createdOrgId;
        await user.update({ unsafeMetadata: next });
      },
    });

    if (!result.ok) {
      setBusy(false);
      setValues((v) => ({ ...v, orgName: result.pendingName || v.orgName }));
      setFormError(result.message);
      setMode("workspace_retry");
      return;
    }

    setValues((v) => ({ ...v, orgName: result.orgName }));

    try {
      // Confirm core lazy-provisioned the Mongo workspace for this org.
      const me = await fetchMe();
      setValues((v) => ({ ...v, orgName: me.workspace.firmName || result.orgName }));
      await new Promise((r) => setTimeout(r, 400));
      setBusy(false);
      await navigate({ to: "/app" });
    } catch (err) {
      setBusy(false);
      setFormError(
        err instanceof Error
          ? err.message
          : "Organization is active, but the workspace is not ready yet. Try again.",
      );
      setMode("workspace_retry");
    }
  }

  useEffect(() => {
    runOrgCompletionRef.current = runOrgCompletion;
  });

  useEffect(() => {
    if (!startInWorkspace) return;
    if (!userLoaded || !orgsLoaded || workspaceStarted.current) return;
    workspaceStarted.current = true;
    void runOrgCompletionRef.current();
  }, [startInWorkspace, userLoaded, orgsLoaded]);

  async function startEmailLinkAfterCreate() {
    if (!signUp) return;
    const { startEmailLinkFlow, cancelEmailLinkFlow } = signUp.createEmailLinkFlow();
    cancelFlowRef.current = cancelEmailLinkFlow;
    setResendAt(Date.now() + RESEND_COOLDOWN_MS);
    setMode("check_inbox");

    const attempt = await startEmailLinkFlow({ redirectUrl: verificationUrl() });
    const verification = attempt.verifications.emailAddress;

    if (verification.status === "verified" || attempt.status === "complete") {
      if (attempt.status === "complete" && attempt.createdSessionId) {
        await setActive?.({ session: attempt.createdSessionId });
      }
      await runOrgCompletion(values.orgName);
      return;
    }

    if (verification.verifiedFromTheSameClient?.()) {
      await runOrgCompletion(values.orgName);
    }
  }

  async function onSubmitDetails(e: FormEvent) {
    e.preventDefault();
    if (!signUpLoaded || !signUp) return;

    const result = validateOnboardingDetails(values);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setFormError(null);
    setBusy(true);

    try {
      await signUp.create({
        emailAddress: result.data.email,
        firstName: result.data.firstName,
        lastName: result.data.lastName,
        unsafeMetadata: { [PENDING_ORG_KEY]: result.data.orgName },
      });
      await startEmailLinkAfterCreate();
    } catch (err) {
      if (isIdentifierExistsError(err)) {
        setMode("existing_email");
        setFormError(null);
      } else {
        setFormError(clerkErrorMessage(err, "We could not start sign-up. Try again."));
      }
    } finally {
      setBusy(false);
    }
  }

  async function onResend() {
    if (!signUp || Date.now() < resendAt) return;
    setBusy(true);
    setFormError(null);
    try {
      cancelFlowRef.current?.();
      await startEmailLinkAfterCreate();
    } catch (err) {
      setFormError(clerkErrorMessage(err, "Could not resend the link."));
    } finally {
      setBusy(false);
    }
  }

  async function onSendSignInLink() {
    if (!signInLoaded || !signIn) return;
    setBusy(true);
    setFormError(null);
    try {
      const { startEmailLinkFlow, cancelEmailLinkFlow } = signIn.createEmailLinkFlow();
      cancelFlowRef.current = cancelEmailLinkFlow;
      const created = await signIn.create({ identifier: values.email });
      const emailLinkFactor = created.supportedFirstFactors?.find(
        (factor) => factor.strategy === "email_link",
      );
      if (!emailLinkFactor || emailLinkFactor.strategy !== "email_link") {
        setFormError("Email link sign-in is not enabled for this account.");
        return;
      }
      setMode("check_inbox");
      setResendAt(Date.now() + RESEND_COOLDOWN_MS);
      const attempt = await startEmailLinkFlow({
        emailAddressId: emailLinkFactor.emailAddressId,
        redirectUrl: verificationUrl(),
      });
      if (attempt.status === "complete" && attempt.createdSessionId) {
        await setSignInActive?.({ session: attempt.createdSessionId });
        await runOrgCompletion();
      }
    } catch (err) {
      setFormError(clerkErrorMessage(err, "Could not send a sign-in link."));
    } finally {
      setBusy(false);
    }
  }

  if (!signUpLoaded || !signInLoaded) {
    return (
      <OnboardingShell step="details" title="Get started" subtitle="Loading…">
        <p className="text-muted">Preparing the form…</p>
      </OnboardingShell>
    );
  }

  return (
    <OnboardingShell
      step={headingStep}
      title={
        mode === "check_inbox"
          ? "Check your inbox"
          : mode === "existing_email"
            ? "Looks like you already have an account"
            : mode === "workspace" || mode === "workspace_retry"
              ? "Setting up your workspace"
              : "Get started"
      }
      subtitle={
        mode === "check_inbox"
          ? `We sent a sign-in link to ${values.email}. Open it on this device to continue.`
          : mode === "workspace"
            ? `Creating ${values.orgName || "your organization"}…`
            : mode === "workspace_retry"
              ? "One more detail and we’re ready."
              : mode === "existing_email"
                ? "We can send a sign-in link to that address instead."
                : "We'll send a sign-in link. No passwords to remember."
      }
      footer={
        mode === "details" || mode === "existing_email" ? (
          <p className="text-muted">
            Already have an account?{" "}
            <Link className={buttonClass({ variant: "link" })} to="/sign-in">
              Sign in
            </Link>
          </p>
        ) : null
      }
    >
      {(mode === "details" || mode === "existing_email") && (
        <DetailsForm
          values={values}
          errors={errors}
          formError={formError}
          busy={busy}
          existingEmail={mode === "existing_email"}
          onChange={setValues}
          onSubmit={onSubmitDetails}
          onSendSignInLink={() => void onSendSignInLink()}
        />
      )}

      {mode === "check_inbox" && (
        <CheckInboxPanel
          email={values.email}
          resendAt={resendAt}
          busy={busy}
          onResend={() => void onResend()}
          onChangeEmail={() => {
            cancelFlowRef.current?.();
            setMode("details");
          }}
        />
      )}

      {mode === "workspace" && <WorkspaceReadyPanel orgName={values.orgName} />}

      {mode === "workspace_retry" && (
        <WorkspaceRetryForm
          initialName={values.orgName}
          busy={busy}
          error={formError}
          onRetry={(name) => void runOrgCompletion(name)}
        />
      )}
    </OnboardingShell>
  );
}

export function OnboardingFlow({ startInWorkspace = false }: { startInWorkspace?: boolean }) {
  if (config.features.authBypass) {
    return (
      <MockOnboardingFlow
        initialStep={startInWorkspace ? "workspace_retry" : "details"}
        initialOrgName={startInWorkspace ? "Pacific Customs" : ""}
      />
    );
  }
  return <ClerkOnboardingFlow startInWorkspace={startInWorkspace} />;
}

function DetailsForm({
  values,
  errors,
  formError,
  busy,
  existingEmail,
  onChange,
  onSubmit,
  onSendSignInLink,
}: {
  values: OnboardingDetails;
  errors: OnboardingFieldErrors;
  formError: string | null;
  busy: boolean;
  existingEmail: boolean;
  onChange: (next: OnboardingDetails) => void;
  onSubmit: (e: FormEvent) => void;
  onSendSignInLink: () => void;
}) {
  const formId = useId();
  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
      <Field id={`${formId}-org`} label="Organization name" error={errors.orgName}>
        <Input
          id={`${formId}-org`}
          name="orgName"
          autoComplete="organization"
          required
          value={values.orgName}
          aria-invalid={Boolean(errors.orgName)}
          aria-describedby={errors.orgName ? `${formId}-org-error` : undefined}
          onChange={(e) => onChange({ ...values, orgName: e.target.value })}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${formId}-first`} label="First name" error={errors.firstName}>
          <Input
            id={`${formId}-first`}
            name="firstName"
            autoComplete="given-name"
            required
            value={values.firstName}
            aria-invalid={Boolean(errors.firstName)}
            onChange={(e) => onChange({ ...values, firstName: e.target.value })}
          />
        </Field>
        <Field id={`${formId}-last`} label="Last name" error={errors.lastName}>
          <Input
            id={`${formId}-last`}
            name="lastName"
            autoComplete="family-name"
            required
            value={values.lastName}
            aria-invalid={Boolean(errors.lastName)}
            onChange={(e) => onChange({ ...values, lastName: e.target.value })}
          />
        </Field>
      </div>

      <Field
        id={`${formId}-email`}
        label="Email address"
        error={errors.email}
        hint="We'll email a one-time sign-in link."
      >
        <Input
          id={`${formId}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={values.email}
          aria-invalid={Boolean(errors.email)}
          onChange={(e) => onChange({ ...values, email: e.target.value })}
        />
      </Field>

      {formError ? (
        <p className="text-small text-status-blocked-text" role="alert">
          {formError}
        </p>
      ) : null}

      {existingEmail ? (
        <div className="flex flex-wrap gap-3">
          <Button type="button" disabled={busy} onClick={onSendSignInLink}>
            {busy ? "Sending…" : "Send me a sign-in link instead"}
          </Button>
          <Button
            type="button"
            variant="secondary"
            disabled={busy}
            onClick={() => onChange({ ...values, email: "" })}
          >
            Use a different email
          </Button>
        </div>
      ) : (
        <Button type="submit" size="lg" disabled={busy}>
          {busy ? "Sending link…" : "Continue"}
        </Button>
      )}
    </form>
  );
}

function CheckInboxPanel({
  email,
  resendAt,
  busy,
  onResend,
  onChangeEmail,
}: {
  email: string;
  resendAt: number;
  busy: boolean;
  onResend: () => void;
  onChangeEmail: () => void;
}) {
  const [remaining, setRemaining] = useState(0);
  useEffect(() => {
    const tick = () => {
      setRemaining(Math.max(0, Math.ceil((resendAt - Date.now()) / 1000)));
    };
    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [resendAt]);

  return (
    <div className="space-y-5">
      <div className="rounded-md border border-hairline bg-subtle px-4 py-3 text-small">
        <p className="font-medium text-ink">Link sent to</p>
        <p className="mt-1 font-mono text-caption break-all text-muted">{email || "your email"}</p>
      </div>
      <p className="text-small text-muted">
        This page finishes automatically when you open the link in this browser. If you open it on
        another device, follow the instructions on that screen.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button
          type="button"
          variant="secondary"
          disabled={busy || remaining > 0}
          onClick={onResend}
        >
          {remaining > 0 ? `Resend in ${remaining}s` : busy ? "Sending…" : "Resend link"}
        </Button>
        <Button type="button" variant="ghost" onClick={onChangeEmail}>
          Change email
        </Button>
      </div>
    </div>
  );
}

function WorkspaceReadyPanel({ orgName }: { orgName: string }) {
  return (
    <div className="space-y-3" aria-live="polite">
      <p className="text-body text-ink">
        Creating <span className="font-medium">{orgName || "your organization"}</span>
      </p>
      <div className="h-1.5 overflow-hidden rounded-full bg-subtle">
        <div className="h-full w-2/3 animate-pulse rounded-full bg-primary" />
      </div>
      <p className="text-small text-muted">Hang tight — opening your workspace next.</p>
    </div>
  );
}

function WorkspaceRetryForm({
  initialName,
  busy,
  error,
  onRetry,
}: {
  initialName: string;
  busy: boolean;
  error: string | null;
  onRetry: (name: string) => void;
}) {
  const [name, setName] = useState(initialName);
  const id = useId();
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        onRetry(name);
      }}
    >
      <Field id={id} label="Organization name" error={error ?? undefined}>
        <Input
          id={id}
          value={name}
          required
          autoComplete="organization"
          onChange={(e) => setName(e.target.value)}
        />
      </Field>
      <Button type="submit" disabled={busy}>
        {busy ? "Retrying…" : "Create workspace"}
      </Button>
    </form>
  );
}
