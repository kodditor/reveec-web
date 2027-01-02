import type { Dossier, MeResponse, SkuDetail, WorkspaceHome } from "@/lib/api/schemas";

/**
 * MOCK DATA — clearly labeled.
 * Used until reveec-core API is available. Toggle via VITE_USE_MOCK (default true).
 */

export const MOCK_BANNER =
  "Showing mock data. Set VITE_USE_MOCK=false once reveec-core /api is reachable.";

/** Mock `GET /api/v1/me` — mirrors lazy-provisioned workspace after onboarding. */
export const mockMe: MeResponse = {
  user: {
    id: "user_bypass",
    email: "broker@pacific.example",
    firstName: "Ada",
    lastName: "Ng",
    imageUrl: null,
  },
  organization: {
    id: "org_bypass_pacific",
    name: "Pacific Customs Brokers LLC",
    role: "org:admin",
  },
  workspace: {
    id: "ws_pacific_customs",
    clerkOrgId: "org_bypass_pacific",
    firmName: "Pacific Customs Brokers LLC",
    planTier: "pilot",
    createdAt: "2026-12-01T00:00:00.000Z",
    updatedAt: "2026-12-26T22:00:00.000Z",
  },
};

export const mockWorkspace: WorkspaceHome = {
  workspaceId: "ws_pacific_customs",
  firmName: "Pacific Customs Brokers LLC",
  skus: [
    {
      id: "sku_8537_01",
      clientId: "cli_monterrey_01",
      clientName: "Monterrey Drive Systems SA",
      skuCode: "PNL-400V-MX",
      description: "Industrial Motor Drive Control Panel",
      finishedHs: "8537.10.91",
      verdict: "BROKER_VERIFICATION_REQUIRED",
      updatedAt: "2026-12-26T22:00:00.000Z",
      flagCount: 2,
    },
    {
      id: "sku_8504_02",
      clientId: "cli_monterrey_01",
      clientName: "Monterrey Drive Systems SA",
      skuCode: "PSU-24V-DIN",
      description: "24V DIN-rail Power Supply",
      finishedHs: "8504.40.95",
      verdict: "PASS",
      updatedAt: "2026-12-20T15:30:00.000Z",
      flagCount: 0,
    },
    {
      id: "sku_8544_03",
      clientId: "cli_ohio_wire",
      clientName: "Ohio Wire Assemblies Inc",
      skuCode: "HAR-CUST-85",
      description: "Custom copper wire harness",
      finishedHs: "8544.42.90",
      verdict: "FAIL",
      updatedAt: "2026-12-18T11:05:00.000Z",
      flagCount: 3,
    },
    {
      id: "sku_8413_04",
      clientId: "cli_ohio_wire",
      clientName: "Ohio Wire Assemblies Inc",
      skuCode: "PMP-CENT-70",
      description: "Centrifugal pump assembly",
      finishedHs: "8413.70.20",
      verdict: "RUNNING",
      updatedAt: "2027-01-01T18:00:00.000Z",
      flagCount: 0,
    },
  ],
};

export const mockSkuDetail: SkuDetail = {
  id: "sku_8537_01",
  clientId: "cli_monterrey_01",
  clientName: "Monterrey Drive Systems SA",
  skuCode: "PNL-400V-MX",
  description: "Industrial Motor Drive Control Panel (assembled in Monterrey, MX)",
  finishedHs: "8537.10.91",
  ruleId: "GN11(o)/85.89",
  valuation: { tv: 1000, nc: 820, currency: "USD" },
  verdict: "BROKER_VERIFICATION_REQUIRED",
  passingBranchId: null,
  rvcTvActual: 47.0,
  rvcTvPotential: 55.5,
  updatedAt: "2026-12-26T22:00:00.000Z",
  isRerunning: false,
  rerunReason: null,
  activeRunId: "run_mock_001",
  bomLines: [
    {
      lineId: "L01",
      partNumber: "ENC-STEEL",
      description: "Powder-coated steel enclosure",
      hsCode: "8538.10",
      originClaim: "MX",
      unitCost: 110,
      qty: 1,
      supplierName: "Aceros Monterrey SA",
      hasValidCert: true,
      treatedAs: "ORIGINATING",
      notes: "Valid blanket USMCA cert",
    },
    {
      lineId: "L02",
      partNumber: "PCB-FR4",
      description: "Bare 4-layer FR-4 PCB",
      hsCode: "8534.00",
      originClaim: "TW",
      unitCost: 18,
      qty: 1,
      supplierName: "Taipei Circuits Ltd",
      hasValidCert: false,
      treatedAs: "NON_ORIGINATING",
    },
    {
      lineId: "L03",
      partNumber: "MCU-PWR",
      description: "MCU + power MOSFETs",
      hsCode: "8542.31",
      originClaim: "CN",
      unitCost: 95,
      qty: 1,
      supplierName: "Shenzhen Semi Co",
      hasValidCert: false,
      treatedAs: "NON_ORIGINATING",
    },
    {
      lineId: "L04",
      partNumber: "HAR-CU",
      description: "Custom copper wire harness",
      hsCode: "8544.42",
      originClaim: "US",
      unitCost: 85,
      qty: 1,
      supplierName: "Midwest Harness LLC",
      hasValidCert: false,
      treatedAs: "NON_ORIGINATING",
      notes: "US-made but missing supplier cert → counted as VNM",
    },
    {
      lineId: "L05",
      partNumber: "HOUS-PC",
      description: "Moulded polycarbonate DIN housing",
      hsCode: "8538.90",
      originClaim: "CN",
      unitCost: 140,
      qty: 1,
      supplierName: "Ningbo Moldings",
      hasValidCert: false,
      treatedAs: "NON_ORIGINATING",
      notes: "Triggers Path A exception (moulded parts of 8538.90)",
    },
    {
      lineId: "L06",
      partNumber: "IO-PCBA",
      description: "Auxiliary I/O PCBA sub-board",
      hsCode: "8538.90",
      originClaim: "CN",
      unitCost: 120,
      qty: 1,
      supplierName: "Dongguan EMS",
      hasValidCert: false,
      treatedAs: "NON_ORIGINATING",
      notes: "Triggers Path A exception (PCA of 8538.90)",
    },
    {
      lineId: "L07",
      partNumber: "PSU-24V",
      description: "24V DIN-rail power supply",
      hsCode: "8504.40",
      originClaim: "US",
      unitCost: 90,
      qty: 1,
      supplierName: "Texas Power Corp",
      hasValidCert: true,
      treatedAs: "ORIGINATING",
    },
    {
      lineId: "L08",
      partNumber: "REL-OL",
      description: "Thermal overload relay",
      hsCode: "8536.49",
      originClaim: "CN",
      unitCost: 72,
      qty: 1,
      supplierName: "Wenzhou Relays",
      hasValidCert: false,
      treatedAs: "NON_ORIGINATING",
    },
    {
      lineId: "L09",
      partNumber: "HW-SS",
      description: "Stainless mounting hardware & labels",
      hsCode: "7318.15",
      originClaim: "CA",
      unitCost: 20,
      qty: 1,
      supplierName: "Ontario Fasteners",
      hasValidCert: true,
      treatedAs: "ORIGINATING",
    },
  ],
  documents: [
    {
      id: "doc_bom_01",
      kind: "BOM",
      filename: "PNL-400V-MX-bom.xlsx",
      uploadedAt: "2026-12-26T18:00:00.000Z",
      status: "READY",
    },
    {
      id: "doc_cert_mx",
      kind: "SUPPLIER_CERT",
      filename: "Aceros-Monterrey-USMCA-2026.pdf",
      uploadedAt: "2026-12-26T18:05:00.000Z",
      sha256: "9f84c2a1…",
      status: "READY",
    },
    {
      id: "doc_cert_us",
      kind: "SUPPLIER_CERT",
      filename: "Texas-Power-USMCA-2026.pdf",
      uploadedAt: "2026-12-26T18:06:00.000Z",
      sha256: "b3e91d…",
      status: "READY",
    },
  ],
  stages: [
    {
      skuId: "sku_8537_01",
      stage: "IntakeNormalizer",
      inputHash: "sha256:intake01",
      status: "PASS",
      flags: [],
      auditNotes: [
        {
          stage: "IntakeNormalizer",
          heading: "BOM schema validated",
          citation: "Internal intake contract",
          body: "9 component lines validated against USITC HS table; finished HS 8537.10.91 accepted.",
          createdAt: "2026-12-26T18:10:00.000Z",
        },
      ],
      durationMs: 42,
      computedAt: "2026-12-26T18:10:00.000Z",
    },
    {
      skuId: "sku_8537_01",
      stage: "RuleResolver",
      inputHash: "sha256:rule01",
      status: "PASS",
      flags: [],
      auditNotes: [
        {
          stage: "RuleResolver",
          heading: "Loaded GN 11(o)/85.89",
          citation: "HTSUS General Note 11(o), Ch. 85, Rule 89",
          body: "Path A: CTH to 8537 except PCA/moulded parts of 8538.90. Path B: shift including excepted materials + RVC 50% TV / 40% NC.",
          createdAt: "2026-12-26T18:10:01.000Z",
        },
      ],
      durationMs: 18,
      computedAt: "2026-12-26T18:10:01.000Z",
    },
    {
      skuId: "sku_8537_01",
      stage: "EvidenceLinker",
      inputHash: "sha256:evid01",
      status: "FLAGGED",
      flags: [
        {
          code: "MISSING_SUPPLIER_CERT",
          severity: "WARNING",
          stage: "EvidenceLinker",
          skuLineId: "L04",
          message: "Midwest Harness LLC US claim lacks a valid USMCA supplier declaration.",
          citation: "19 CFR § 182.12",
          remediation: "Request a signed USMCA cert covering HS 8544.42 from Midwest Harness LLC.",
        },
      ],
      auditNotes: [
        {
          stage: "EvidenceLinker",
          heading: "Conservative VNM downgrade",
          citation: "19 CFR § 182.12",
          body: "Line L04 (US wire harness, $85) treated as non-originating pending supplier cert.",
          createdAt: "2026-12-26T18:10:02.000Z",
        },
      ],
      durationMs: 55,
      computedAt: "2026-12-26T18:10:02.000Z",
    },
    {
      skuId: "sku_8537_01",
      stage: "TariffShiftEngine",
      inputHash: "sha256:shift01",
      status: "FLAGGED",
      flags: [
        {
          code: "PATH_A_EXCEPTION_HIT",
          severity: "INFO",
          stage: "TariffShiftEngine",
          skuLineId: "L05",
          message: "8538.90 moulded part blocks pure Path A tariff shift.",
          citation: "HTSUS GN 11(o)/85.89 Path A",
        },
      ],
      auditNotes: [
        {
          stage: "TariffShiftEngine",
          heading: "Path A fails on excepted materials",
          citation: "HTSUS GN 11(o)/85.89",
          body: "L05 + L06 (8538.90) force Path B evaluation.",
          createdAt: "2026-12-26T18:10:03.000Z",
        },
      ],
      durationMs: 31,
      computedAt: "2026-12-26T18:10:03.000Z",
    },
    {
      skuId: "sku_8537_01",
      stage: "RvcEngine",
      inputHash: "sha256:rvc01",
      status: "FLAGGED",
      flags: [
        {
          code: "RVC_TV_BELOW_THRESHOLD",
          severity: "WARNING",
          stage: "RvcEngine",
          message: "TV RVC 47.0% is below the 50% Path B threshold.",
          citation: "19 CFR Part 182 App. A § 7",
          remediation: "Collect Line L04 cert to lift TV RVC to ~55.5%.",
        },
      ],
      auditNotes: [
        {
          stage: "RvcEngine",
          heading: "RVC_TV calculation",
          citation: "19 CFR Part 182 App. A § 7",
          formula: "RVC_TV = (1000 - 530) / 1000 = 47.00%",
          body: "Current VNM $530. Potential VNM with L04 cert: $445 → 55.5% TV.",
          createdAt: "2026-12-26T18:10:04.000Z",
        },
      ],
      durationMs: 12,
      computedAt: "2026-12-26T18:10:04.000Z",
    },
    {
      skuId: "sku_8537_01",
      stage: "AstEvaluator",
      inputHash: "sha256:ast01",
      status: "FLAGGED",
      flags: [],
      auditNotes: [
        {
          stage: "AstEvaluator",
          heading: "No AST branch passed",
          citation: "HTSUS GN 11(o)/85.89",
          body: "Path A failed (exceptions). Path B TV/NC below thresholds with current VNM.",
          createdAt: "2026-12-26T18:10:05.000Z",
        },
      ],
      durationMs: 8,
      computedAt: "2026-12-26T18:10:05.000Z",
    },
    {
      skuId: "sku_8537_01",
      stage: "ModifierEngine",
      inputHash: "sha256:mod01",
      status: "SKIPPED",
      flags: [],
      auditNotes: [
        {
          stage: "ModifierEngine",
          heading: "De minimis cannot rescue Path A",
          citation: "19 CFR 182 App. A § 11",
          formula: "excepted share = 260 / 1000 = 26.0% > 10%",
          body: "8538.90 excepted value exceeds 10% de minimis cap; modifier skipped as non-rescuing.",
          createdAt: "2026-12-26T18:10:05.500Z",
        },
      ],
      durationMs: 4,
      computedAt: "2026-12-26T18:10:05.500Z",
    },
    {
      skuId: "sku_8537_01",
      stage: "VerdictSynthesizer",
      inputHash: "sha256:verd01",
      status: "FLAGGED",
      flags: [
        {
          code: "BROKER_REVIEW_REMEDIATION",
          severity: "WARNING",
          stage: "VerdictSynthesizer",
          message: "Engine suggests broker review: one missing US cert unlocks Path B PASS.",
          remediation: "Email Midwest Harness LLC for a USMCA declaration covering HS 8544.42.",
        },
      ],
      auditNotes: [
        {
          stage: "VerdictSynthesizer",
          heading: "Broker verification recommended",
          citation: "Product positioning: 3-state verdict",
          body: "Current mathematical result is FAIL; remediation is clear and low-friction, so UI surfaces BROKER_VERIFICATION_REQUIRED with uplift note.",
          createdAt: "2026-12-26T18:10:06.000Z",
        },
      ],
      durationMs: 120,
      computedAt: "2026-12-26T18:10:06.000Z",
    },
    {
      skuId: "sku_8537_01",
      stage: "DossierAssembler",
      inputHash: "sha256:dos01",
      status: "PASS",
      flags: [],
      auditNotes: [
        {
          stage: "DossierAssembler",
          heading: "Draft dossier assembled",
          citation: "19 CFR § 182.12 (9 data elements)",
          body: "PDF/Excel pack generated with stage audit notes and certification element placeholders.",
          createdAt: "2026-12-26T18:10:08.000Z",
        },
      ],
      durationMs: 210,
      computedAt: "2026-12-26T18:10:08.000Z",
    },
  ],
};

export const mockDossier: Dossier = {
  skuId: "sku_8537_01",
  version: "2026-12-26T18:10:08Z",
  generatedAt: "2026-12-26T18:10:08.000Z",
  verdict: "BROKER_VERIFICATION_REQUIRED",
  downloadUrl: "#mock-dossier-pdf",
  excelDownloadUrl: "#mock-dossier-xlsx",
  certificationElements: [
    { element: 1, label: "Certifier type", value: "Importer (via broker workspace)" },
    {
      element: 2,
      label: "Certifier name / address / contact",
      value: "Pacific Customs Brokers LLC — mock",
    },
    { element: 3, label: "Exporter", value: "Monterrey Drive Systems SA — mock" },
    { element: 4, label: "Producer", value: "Monterrey Drive Systems SA — mock" },
    { element: 5, label: "Importer", value: "Ohio Wire Assemblies Inc — mock" },
    { element: 6, label: "Description / HS", value: "PNL-400V-MX / 8537.10.91" },
    { element: 7, label: "HS tariff classification", value: "8537.10.91" },
    { element: 8, label: "Origin criterion", value: "B (pending remediation)" },
    { element: 9, label: "Blanket period", value: "2026-01-01 → 2026-12-31" },
  ],
};

export function getMockSkuDetail(skuId: string): SkuDetail {
  if (skuId === mockSkuDetail.id) {
    return mockSkuDetail;
  }

  const summary = mockWorkspace.skus.find((s) => s.id === skuId);
  if (!summary) {
    throw new Error(`Mock SKU not found: ${skuId}`);
  }

  return {
    ...mockSkuDetail,
    id: summary.id,
    clientId: summary.clientId,
    clientName: summary.clientName,
    skuCode: summary.skuCode,
    description: summary.description,
    finishedHs: summary.finishedHs,
    verdict: summary.verdict,
    updatedAt: summary.updatedAt,
    bomLines:
      summary.verdict === "PASS" ? mockSkuDetail.bomLines.slice(0, 3) : mockSkuDetail.bomLines,
    stages:
      summary.verdict === "RUNNING"
        ? mockSkuDetail.stages.map((s, idx) =>
            idx < 3 ? s : { ...s, status: "SKIPPED" as const, flags: [], auditNotes: [] },
          )
        : mockSkuDetail.stages,
    isRerunning: summary.verdict === "RUNNING",
    rerunReason: summary.verdict === "RUNNING" ? "SKU_REVALIDATE after BOM HS edit" : null,
    activeRunId: summary.verdict === "RUNNING" ? "run_mock_001" : "run_mock_001",
  };
}
