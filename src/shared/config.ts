import type { WorkspaceSettings } from "@/shared/domain";

export interface RuntimeConfig {
  mapboxToken?: string;
  supabaseUrl?: string;
  supabaseAnonKey?: string;
  missingKeys: Array<"MAPBOX_TOKEN" | "SUPABASE_URL" | "SUPABASE_ANON_KEY">;
  mapboxConfigured: boolean;
  supabaseConfigured: boolean;
}

function readValue(values: Array<string | undefined>): string | undefined {
  return values.find((value) => typeof value === "string" && value.trim().length > 0)?.trim();
}

export function resolveRuntimeConfig(
  env: Record<string, string | undefined>,
  overrides?: Partial<WorkspaceSettings>
): RuntimeConfig {
  const mapboxToken = readValue([overrides?.mapboxToken, env.VITE_MAPBOX_TOKEN]);
  const supabaseUrl = readValue([overrides?.supabaseUrl, env.VITE_SUPABASE_URL]);
  const supabaseAnonKey = readValue([overrides?.supabaseAnonKey, env.VITE_SUPABASE_ANON_KEY]);

  const missingKeys: RuntimeConfig["missingKeys"] = [];

  if (!mapboxToken) {
    missingKeys.push("MAPBOX_TOKEN");
  }

  if (!supabaseUrl) {
    missingKeys.push("SUPABASE_URL");
  }

  if (!supabaseAnonKey) {
    missingKeys.push("SUPABASE_ANON_KEY");
  }

  return {
    mapboxToken,
    supabaseUrl,
    supabaseAnonKey,
    missingKeys,
    mapboxConfigured: Boolean(mapboxToken),
    supabaseConfigured: Boolean(supabaseUrl && supabaseAnonKey)
  };
}

export function loadRuntimeConfig(overrides?: Partial<WorkspaceSettings>): RuntimeConfig {
  return resolveRuntimeConfig(import.meta.env as Record<string, string | undefined>, overrides);
}
