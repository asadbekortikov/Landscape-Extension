import { useEffect, useMemo, useState } from "react";

import { BrandMark } from "@/components/BrandMark";
import { ConfigPills } from "@/components/ConfigPills";
import { SectionCard } from "@/components/SectionCard";
import { loadRuntimeConfig } from "@/shared/config";
import { DEFAULT_WORKSPACE_SETTINGS } from "@/shared/defaults";
import type { WorkspaceSettings } from "@/shared/domain";
import { createExtensionStorage } from "@/shared/storage";

type EditableSettingsField = Exclude<keyof WorkspaceSettings, "pricingTemplates">;

interface OptionsViewProps {
  settings: WorkspaceSettings;
  saveMessage?: string;
  onFieldChange: (field: EditableSettingsField, value: string) => void;
  onSave: () => Promise<void>;
}

export function OptionsView({ settings, saveMessage, onFieldChange, onSave }: OptionsViewProps) {
  const config = loadRuntimeConfig(settings);

  return (
    <div className="app-shell px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="surface-panel flex flex-col gap-5 p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <BrandMark />
            <p className="max-w-2xl text-sm leading-6 text-muted">
              Configure workspace defaults, provider tokens, and pricing placeholders for the measurement shell.
            </p>
          </div>
          <ConfigPills mapboxReady={config.mapboxConfigured} supabaseReady={config.supabaseConfigured} />
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <SectionCard title="Workspace profile" eyebrow="Company defaults">
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                <span className="surface-label">Company name</span>
                <input
                  className="surface-input"
                  value={settings.companyName}
                  onChange={(event) => onFieldChange("companyName", event.target.value)}
                />
              </label>
              <label>
                <span className="surface-label">Company email</span>
                <input
                  className="surface-input"
                  value={settings.companyEmail}
                  onChange={(event) => onFieldChange("companyEmail", event.target.value)}
                />
              </label>
              <label>
                <span className="surface-label">Company phone</span>
                <input
                  className="surface-input"
                  value={settings.companyPhone}
                  onChange={(event) => onFieldChange("companyPhone", event.target.value)}
                />
              </label>
              <label>
                <span className="surface-label">Measurement unit</span>
                <select
                  className="surface-input"
                  value={settings.measurementUnit}
                  onChange={(event) => onFieldChange("measurementUnit", event.target.value)}
                >
                  <option value="sq_ft">Square feet</option>
                  <option value="acre">Acres</option>
                </select>
              </label>
            </div>
          </SectionCard>

          <SectionCard title="Provider configuration" eyebrow="Safe fallbacks">
            <div className="space-y-4">
              <label>
                <span className="surface-label">Mapbox token override</span>
                <input
                  className="surface-input"
                  placeholder="pk.ey..."
                  value={settings.mapboxToken ?? ""}
                  onChange={(event) => onFieldChange("mapboxToken", event.target.value)}
                />
              </label>
              <label>
                <span className="surface-label">Supabase URL override</span>
                <input
                  className="surface-input"
                  placeholder="https://project.supabase.co"
                  value={settings.supabaseUrl ?? ""}
                  onChange={(event) => onFieldChange("supabaseUrl", event.target.value)}
                />
              </label>
              <label>
                <span className="surface-label">Supabase anon key override</span>
                <textarea
                  className="surface-input min-h-28 resize-y"
                  placeholder="eyJ..."
                  value={settings.supabaseAnonKey ?? ""}
                  onChange={(event) => onFieldChange("supabaseAnonKey", event.target.value)}
                />
              </label>
            </div>
          </SectionCard>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <SectionCard title="Pricing defaults" eyebrow="Editable later">
            <div className="space-y-3">
              {settings.pricingTemplates.map((template) => (
                <div key={template.id} className="rounded-[1.5rem] border border-line bg-background/70 p-4">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="font-semibold text-ink">{template.name}</p>
                    <span className="surface-chip">{template.pricingMode}</span>
                  </div>
                  <p className="text-sm text-muted">
                    {template.rate
                      ? `Default rate ${template.rate.toFixed(2)} per sq ft.`
                      : "Tier rules scaffolded for later editing."}
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            title="Save scaffold settings"
            eyebrow="Storage abstraction"
            action={
              <button className="surface-button-primary" onClick={() => void onSave()}>
                Save settings
              </button>
            }
          >
            <div className="space-y-3">
              <p className="text-sm leading-6 text-muted">
                These values persist through the shared chrome.storage adapter so the popup and estimator can read the same workspace context.
              </p>
              <p className="rounded-2xl border border-dashed border-line p-4 text-sm leading-6 text-muted">
                {saveMessage ?? "No changes saved yet in this browser profile."}
              </p>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

export function OptionsApp() {
  const storage = useMemo(() => createExtensionStorage(), []);
  const [settings, setSettings] = useState<WorkspaceSettings>(DEFAULT_WORKSPACE_SETTINGS);
  const [saveMessage, setSaveMessage] = useState<string>();

  useEffect(() => {
    async function load() {
      await storage.ensureSeedData();
      setSettings(await storage.getWorkspaceSettings());
    }

    void load();
  }, [storage]);

  function handleFieldChange(field: EditableSettingsField, value: string) {
    setSettings((current) => ({
      ...current,
      [field]: value
    }));
  }

  async function handleSave() {
    await storage.saveWorkspaceSettings(settings);
    setSaveMessage(`Saved locally at ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}.`);
  }

  return (
    <OptionsView onFieldChange={handleFieldChange} onSave={handleSave} saveMessage={saveMessage} settings={settings} />
  );
}
