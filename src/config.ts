import { z } from "zod";

const boolFromEnv = z.preprocess((value) => {
  if (typeof value === "boolean") return value;
  if (typeof value !== "string") return false;
  const normalized = value.trim().toLowerCase();
  if (["1", "true", "yes", "on"].includes(normalized)) return true;
  if (["0", "false", "no", "off", ""].includes(normalized)) return false;
  return value;
}, z.boolean());

const EnvSchema = z.object({
  VITE_APP_NAME: z.string().default("Reveec"),
  VITE_APP_ORIGIN: z.string().default("https://reveec.kodditor.co"),
  VITE_API_BASE_PATH: z.string().default("/api/v1"),
  VITE_API_PROXY_TARGET: z.string().default("http://127.0.0.1:8787"),
  VITE_CLERK_PUBLISHABLE_KEY: z.string().optional().default(""),
  VITE_CLERK_SIGN_IN_URL: z.string().default("/sign-in"),
  VITE_CLERK_SIGN_UP_URL: z.string().default("/get-started"),
  VITE_USE_MOCK: boolFromEnv.default(true),
  VITE_AUTH_BYPASS: boolFromEnv.default(false),
});

export type AppConfig = {
  app: {
    name: string;
    origin: string;
  };
  api: {
    basePath: string;
    proxyTarget: string;
  };
  clerk: {
    publishableKey: string;
    signInUrl: string;
    signUpUrl: string;
  };
  features: {
    useMock: boolean;
    authBypass: boolean;
  };
  /** Display formats (dayjs tokens). Not env-driven. */
  format: {
    /** e.g. `1 Feb, 2026` */
    date: string;
  };
};

function formatZodError(error: z.ZodError): string {
  return error.issues
    .map((issue) => {
      const path = issue.path.length > 0 ? issue.path.join(".") : "(root)";
      return `  - ${path}: ${issue.message}`;
    })
    .join("\n");
}

type ConfigEnv = Partial<ImportMetaEnv> & Record<string, string | boolean | undefined>;

function loadConfig(env: ConfigEnv = import.meta.env): AppConfig {
  const parsed = EnvSchema.safeParse({
    VITE_APP_NAME: env.VITE_APP_NAME,
    VITE_APP_ORIGIN: env.VITE_APP_ORIGIN,
    VITE_API_BASE_PATH: env.VITE_API_BASE_PATH,
    VITE_API_PROXY_TARGET: env.VITE_API_PROXY_TARGET,
    VITE_CLERK_PUBLISHABLE_KEY: env.VITE_CLERK_PUBLISHABLE_KEY,
    VITE_CLERK_SIGN_IN_URL: env.VITE_CLERK_SIGN_IN_URL,
    VITE_CLERK_SIGN_UP_URL: env.VITE_CLERK_SIGN_UP_URL,
    VITE_USE_MOCK: env.VITE_USE_MOCK,
    VITE_AUTH_BYPASS: env.VITE_AUTH_BYPASS,
  });

  if (!parsed.success) {
    throw new Error(`Invalid environment configuration:\n${formatZodError(parsed.error)}`);
  }

  const raw = parsed.data;
  const useMock = raw.VITE_USE_MOCK;
  const hasClerkKey = raw.VITE_CLERK_PUBLISHABLE_KEY.trim().length > 0;
  // Bypass Clerk when explicitly requested, or in mock mode with no publishable key
  // so local/CI scaffolds can run without Dashboard secrets.
  const authBypass = raw.VITE_AUTH_BYPASS || (useMock && !hasClerkKey);

  if (!authBypass && !hasClerkKey) {
    throw new Error(
      "Invalid environment configuration:\n  - VITE_CLERK_PUBLISHABLE_KEY: required unless VITE_AUTH_BYPASS=true or (VITE_USE_MOCK=true with empty key)",
    );
  }

  if (hasClerkKey && !raw.VITE_CLERK_PUBLISHABLE_KEY.startsWith("pk_")) {
    throw new Error(
      "Invalid environment configuration:\n  - VITE_CLERK_PUBLISHABLE_KEY: must start with pk_test_ or pk_live_",
    );
  }

  return {
    app: {
      name: raw.VITE_APP_NAME,
      origin: raw.VITE_APP_ORIGIN.replace(/\/$/, ""),
    },
    api: {
      basePath: raw.VITE_API_BASE_PATH.replace(/\/$/, "") || "/api/v1",
      proxyTarget: raw.VITE_API_PROXY_TARGET.replace(/\/$/, ""),
    },
    clerk: {
      publishableKey: raw.VITE_CLERK_PUBLISHABLE_KEY.trim(),
      signInUrl: raw.VITE_CLERK_SIGN_IN_URL,
      signUpUrl: raw.VITE_CLERK_SIGN_UP_URL,
    },
    features: {
      useMock,
      authBypass,
    },
    format: {
      date: "D MMM, YYYY",
    },
  };
}

/** Structured app config from `import.meta.env`, Zod-validated. */
const config = loadConfig();

export default config;
export { loadConfig };
