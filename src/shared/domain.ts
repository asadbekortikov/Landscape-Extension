export type UserRole = "admin" | "estimator";
export type ServiceType = "lawn-maintenance" | "mulching";
export type PricingMode = "flat" | "per_sq_ft" | "tiered" | "multiplier";
export type MeasurementUnit = "sq_ft" | "acre";
export type EstimateStatus = "draft" | "quoted";

export interface UserSession {
  userId: string;
  email: string;
  fullName: string;
  companyName: string;
  role: UserRole;
  authStatus: "stubbed" | "authenticated";
}

export interface PricingTier {
  minSqFt: number;
  maxSqFt?: number;
  rate: number;
}

export interface PricingTemplate {
  id: string;
  name: string;
  serviceType: ServiceType;
  pricingMode: PricingMode;
  currency: "USD";
  rate?: number;
  multiplier?: number;
  tiers?: PricingTier[];
}

export interface ExclusionZone {
  id: string;
  parentZoneId: string;
  name: string;
  areaSqFt: number;
}

export interface Zone {
  id: string;
  name: string;
  serviceType: ServiceType;
  areaSqFt: number;
  note?: string;
  exclusions: ExclusionZone[];
}

export interface QuoteLineItem {
  id: string;
  label: string;
  quantity: number;
  unitLabel: string;
  rate: number;
  total: number;
}

export interface QuoteDraft {
  currency: "USD";
  subtotal: number;
  total: number;
  notes?: string;
  lineItems: QuoteLineItem[];
}

export interface EstimateProject {
  id: string;
  propertyAddress: string;
  contactName?: string;
  status: EstimateStatus;
  createdAt: string;
  updatedAt: string;
  zones: Zone[];
  quoteDraft: QuoteDraft;
}

export interface RecentProjectMetadata {
  projectId: string;
  propertyAddress: string;
  updatedAt: string;
  zoneCount: number;
  status: EstimateStatus;
}

export interface WorkspaceSettings {
  companyName: string;
  companyEmail: string;
  companyPhone: string;
  measurementUnit: MeasurementUnit;
  pricingTemplates: PricingTemplate[];
  mapboxToken?: string;
  supabaseUrl?: string;
  supabaseAnonKey?: string;
}
