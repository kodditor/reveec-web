import { z } from "zod";

/**
 * Draft API schemas expected by reveec-web.
 * Reconcile with kodditor/reveec-core docs/api.md before treating as stable.
 */

export const StageNameSchema = z.enum([
  "IntakeNormalizer",
  "RuleResolver",
  "EvidenceLinker",
  "TariffShiftEngine",
  "RvcEngine",
  "AstEvaluator",
  "ModifierEngine",
  "VerdictSynthesizer",
  "DossierAssembler",
]);

export const StageStatusSchema = z.enum(["PASS", "FLAGGED", "BLOCKED", "SKIPPED"]);

export const FlagSeveritySchema = z.enum(["BLOCKER", "WARNING", "INFO"]);

export const FlagSchema = z.object({
  code: z.string(),
  severity: FlagSeveritySchema,
  stage: StageNameSchema,
  skuLineId: z.string().optional(),
  message: z.string(),
  citation: z.string().optional(),
  remediation: z.string().optional(),
});

export const AuditNoteSchema = z.object({
  stage: StageNameSchema,
  heading: z.string(),
  citation: z.string(),
  formula: z.string().optional(),
  body: z.string(),
  createdAt: z.string(),
});

export const StageResultSchema = z.object({
  skuId: z.string(),
  stage: StageNameSchema,
  inputHash: z.string(),
  status: StageStatusSchema,
  data: z.unknown().optional(),
  flags: z.array(FlagSchema),
  auditNotes: z.array(AuditNoteSchema),
  durationMs: z.number(),
  computedAt: z.string(),
});

export const VerdictStateSchema = z.enum([
  "PASS",
  "FAIL",
  "BROKER_VERIFICATION_REQUIRED",
  "RUNNING",
  "NOT_STARTED",
]);

export const SkuSummarySchema = z.object({
  id: z.string(),
  clientId: z.string(),
  clientName: z.string(),
  skuCode: z.string(),
  description: z.string(),
  finishedHs: z.string(),
  verdict: VerdictStateSchema,
  updatedAt: z.string(),
  flagCount: z.number().int().nonnegative(),
});

export const BomLineSchema = z.object({
  lineId: z.string(),
  partNumber: z.string(),
  description: z.string(),
  hsCode: z.string(),
  originClaim: z.string(),
  unitCost: z.number(),
  qty: z.number(),
  supplierName: z.string(),
  hasValidCert: z.boolean(),
  treatedAs: z.enum(["ORIGINATING", "NON_ORIGINATING", "PENDING"]),
  notes: z.string().optional(),
});

export const DocumentSummarySchema = z.object({
  id: z.string(),
  kind: z.enum(["BOM", "SUPPLIER_CERT", "INVOICE", "OTHER", "DOSSIER"]),
  filename: z.string(),
  uploadedAt: z.string(),
  sha256: z.string().optional(),
  status: z.enum(["READY", "PROCESSING", "FAILED"]),
});

export const SkuDetailSchema = z.object({
  id: z.string(),
  clientId: z.string(),
  clientName: z.string(),
  skuCode: z.string(),
  description: z.string(),
  finishedHs: z.string(),
  ruleId: z.string().nullable(),
  valuation: z.object({
    tv: z.number(),
    nc: z.number().nullable(),
    currency: z.literal("USD"),
  }),
  verdict: VerdictStateSchema,
  passingBranchId: z.string().nullable(),
  rvcTvActual: z.number().nullable(),
  rvcTvPotential: z.number().nullable(),
  updatedAt: z.string(),
  bomLines: z.array(BomLineSchema),
  documents: z.array(DocumentSummarySchema),
  stages: z.array(StageResultSchema),
  isRerunning: z.boolean().default(false),
  rerunReason: z.string().nullable().optional(),
  activeRunId: z.string().nullable().optional(),
});

export const DossierSchema = z.object({
  skuId: z.string(),
  version: z.string(),
  generatedAt: z.string(),
  verdict: VerdictStateSchema,
  certificationElements: z.array(
    z.object({
      element: z.number().int().min(1).max(9),
      label: z.string(),
      value: z.string(),
    }),
  ),
  downloadUrl: z.string(),
  excelDownloadUrl: z.string().optional(),
});

export const WorkspaceHomeSchema = z.object({
  workspaceId: z.string(),
  firmName: z.string(),
  skus: z.array(SkuSummarySchema),
});

/** `GET /api/v1/me` — user + active org + lazily provisioned workspace. */
export const MeSchema = z.object({
  user: z.object({
    id: z.string(),
    email: z.string().nullable(),
    firstName: z.string().nullable(),
    lastName: z.string().nullable(),
    imageUrl: z.string().nullable(),
  }),
  organization: z.object({
    id: z.string(),
    name: z.string(),
    role: z.string().nullable(),
  }),
  workspace: z.object({
    id: z.string(),
    clerkOrgId: z.string(),
    firmName: z.string(),
    planTier: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
  }),
});

export type StageName = z.infer<typeof StageNameSchema>;
export type StageStatus = z.infer<typeof StageStatusSchema>;
export type Flag = z.infer<typeof FlagSchema>;
export type AuditNote = z.infer<typeof AuditNoteSchema>;
export type StageResult = z.infer<typeof StageResultSchema>;
export type VerdictState = z.infer<typeof VerdictStateSchema>;
export type SkuSummary = z.infer<typeof SkuSummarySchema>;
export type BomLine = z.infer<typeof BomLineSchema>;
export type DocumentSummary = z.infer<typeof DocumentSummarySchema>;
export type SkuDetail = z.infer<typeof SkuDetailSchema>;
export type Dossier = z.infer<typeof DossierSchema>;
export type WorkspaceHome = z.infer<typeof WorkspaceHomeSchema>;
export type MeResponse = z.infer<typeof MeSchema>;
