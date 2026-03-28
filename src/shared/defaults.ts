import type { EstimateProject, PricingTemplate, QuoteDraft, UserSession, WorkspaceSettings } from "@/shared/domain";

const defaultPricingTemplates: PricingTemplate[] = [
  {
    id: "pricing-lawn-maintenance",
    name: "Lawn maintenance",
    serviceType: "lawn-maintenance",
    pricingMode: "per_sq_ft",
    currency: "USD",
    rate: 0.12
  },
  {
    id: "pricing-mulching",
    name: "Mulching",
    serviceType: "mulching",
    pricingMode: "tiered",
    currency: "USD",
    tiers: [
      { minSqFt: 0, maxSqFt: 1000, rate: 0.45 },
      { minSqFt: 1001, maxSqFt: 4000, rate: 0.4 },
      { minSqFt: 4001, rate: 0.35 }
    ]
  }
];

export const DEFAULT_SESSION: UserSession = {
  userId: "stub-user",
  email: "owner@landscope.test",
  fullName: "LandScope Owner",
  companyName: "LandScope Demo Co.",
  role: "admin",
  authStatus: "stubbed"
};

export const DEFAULT_WORKSPACE_SETTINGS: WorkspaceSettings = {
  companyName: "LandScope Demo Co.",
  companyEmail: "owner@landscope.test",
  companyPhone: "(555) 010-2400",
  measurementUnit: "sq_ft",
  pricingTemplates: defaultPricingTemplates
};

export function createEmptyQuoteDraft(): QuoteDraft {
  return {
    currency: "USD",
    subtotal: 0,
    total: 0,
    notes: "Quote totals will appear here once measurement logic is connected.",
    lineItems: []
  };
}

export function createStarterProject(overrides: Partial<EstimateProject> = {}): EstimateProject {
  const now = new Date().toISOString();

  return {
    id: overrides.id ?? `project-${now}`,
    propertyAddress: overrides.propertyAddress ?? "742 Evergreen Terrace",
    status: overrides.status ?? "draft",
    createdAt: overrides.createdAt ?? now,
    updatedAt: overrides.updatedAt ?? now,
    contactName: overrides.contactName,
    zones: overrides.zones ?? [],
    quoteDraft: overrides.quoteDraft ?? createEmptyQuoteDraft()
  };
}
