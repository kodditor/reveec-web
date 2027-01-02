import { z } from "zod";

export const onboardingDetailsSchema = z.object({
  orgName: z
    .string()
    .trim()
    .min(2, "Organization name needs at least 2 characters.")
    .max(80, "Keep the organization name under 80 characters."),
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required.")
    .max(50, "Keep the first name under 50 characters."),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required.")
    .max(50, "Keep the last name under 50 characters."),
  email: z
    .string()
    .trim()
    .email("Enter a valid work email address.")
    .max(254, "That email is too long."),
});

export type OnboardingDetails = z.infer<typeof onboardingDetailsSchema>;

export type OnboardingFieldErrors = Partial<Record<keyof OnboardingDetails, string>>;

export function validateOnboardingDetails(
  values: OnboardingDetails,
): { ok: true; data: OnboardingDetails } | { ok: false; errors: OnboardingFieldErrors } {
  const parsed = onboardingDetailsSchema.safeParse(values);
  if (parsed.success) {
    return { ok: true, data: parsed.data };
  }
  const errors: OnboardingFieldErrors = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in errors)) {
      errors[key as keyof OnboardingDetails] = issue.message;
    }
  }
  return { ok: false, errors };
}
