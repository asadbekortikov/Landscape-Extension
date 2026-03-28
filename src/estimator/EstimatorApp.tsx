import { useEffect, useMemo, useState } from "react";

import { BrandMark } from "@/components/BrandMark";
import { ConfigPills } from "@/components/ConfigPills";
import { EmptyState } from "@/components/EmptyState";
import { SectionCard } from "@/components/SectionCard";
import { loadRuntimeConfig } from "@/shared/config";
import { createStarterProject } from "@/shared/defaults";
import type { RecentProjectMetadata, UserSession, WorkspaceSettings } from "@/shared/domain";
import { formatCurrency, formatTimestamp } from "@/shared/formatters";
import {
  getSessionMessage,
  getSettingsMessage,
  loadRecentEstimatesMessage,
  saveEstimateDraftMessage
} from "@/shared/messages";

interface EstimatorViewProps {
  session?: UserSession;
  settings?: WorkspaceSettings;
  recentProjects: RecentProjectMetadata[];
  propertyAddress: string;
  drawerOpen: boolean;
  saveMessage?: string;
  onPropertyAddressChange: (value: string) => void;
  onToggleDrawer: () => void;
  onSaveDraft: () => Promise<void>;
}

export function EstimatorView({
  session,
  settings,
  recentProjects,
  propertyAddress,
  drawerOpen,
  saveMessage,
  onPropertyAddressChange,
  onToggleDrawer,
  onSaveDraft
}: EstimatorViewProps) {
  const config = loadRuntimeConfig(settings);
  const subtotal = settings?.pricingTemplates[0]?.rate ? settings.pricingTemplates[0].rate * 2200 : 0;

  return (
    <div className="app-shell px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1500px] flex-col gap-4">
        <header className="surface-panel flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <BrandMark />
            <div className="hidden h-10 w-px bg-line lg:block" />
            <p className="max-w-xl text-sm leading-6 text-muted">
              Draft measurement workspace for {session?.companyName ?? "your team"} with room for Mapbox, drawing tools, and quoting flows.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="min-w-[280px] flex-1">
              <input
                className="surface-input"
                placeholder="Search or paste property address"
                value={propertyAddress}
                onChange={(event) => onPropertyAddressChange(event.target.value)}
              />
            </div>
            <button className="surface-button-secondary" onClick={onToggleDrawer}>
              {drawerOpen ? "Collapse quote drawer" : "Expand quote drawer"}
            </button>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-4 lg:flex-row">
          <main className="flex min-h-[680px] flex-1 flex-col gap-4">
            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
              <SectionCard title="Map canvas" eyebrow="Future Mapbox surface">
                <div className="min-h-[420px] rounded-[1.75rem] border border-dashed border-line bg-[linear-gradient(135deg,rgba(112,145,90,0.07),rgba(236,229,216,0.6))] p-5">
                  <EmptyState
                    title="Map rendering not connected yet"
                    description="This area is reserved for the owned estimator map, polygon drawing controls, exclusion zones, and measurement overlays."
                  />
                </div>
              </SectionCard>

              <SectionCard title="Zones and exclusions" eyebrow="Measurement placeholders">
                <div className="space-y-3">
                  <EmptyState
                    title="Zone list placeholder"
                    description="Named service zones, exclusion chips, and per-zone pricing summaries will appear here once drawing logic is implemented."
                  />
                  <div className="rounded-[1.5rem] border border-line bg-background/70 p-4">
                    <p className="text-sm font-semibold text-ink">Current draft assumptions</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="surface-chip">Straight-edge polygons</span>
                      <span className="surface-chip">Exclusion subtractors</span>
                      <span className="surface-chip">Multi-zone rollup</span>
                    </div>
                  </div>
                </div>
              </SectionCard>
            </div>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <SectionCard title="Recent draft estimates" eyebrow="Local scaffold data">
                <div className="space-y-3">
                  {recentProjects.length ? (
                    recentProjects.map((project) => (
                      <div key={project.projectId} className="rounded-[1.5rem] border border-line bg-background/70 p-4">
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <p className="font-semibold text-ink">{project.propertyAddress}</p>
                          <span className="surface-chip">{project.status}</span>
                        </div>
                        <p className="text-sm text-muted">
                          {project.zoneCount} zones scaffolded and updated {formatTimestamp(project.updatedAt)}
                        </p>
                      </div>
                    ))
                  ) : (
                    <EmptyState
                      title="No drafts yet"
                      description="Use the quote drawer action to save a starter project into local extension storage."
                    />
                  )}
                </div>
              </SectionCard>

              <SectionCard title="Runtime readiness" eyebrow="Env and override state">
                <div className="space-y-4">
                  <ConfigPills mapboxReady={config.mapboxConfigured} supabaseReady={config.supabaseConfigured} />
                  <p className="text-sm leading-6 text-muted">
                    Missing provider values keep the shell functional. The estimator should render placeholders rather than crash while tokens are absent during setup.
                  </p>
                  <div className="rounded-[1.5rem] border border-dashed border-line p-4 text-sm leading-6 text-muted">
                    Missing keys: {config.missingKeys.length ? config.missingKeys.join(", ") : "none"}
                  </div>
                </div>
              </SectionCard>
            </div>
          </main>

          <aside
            className={`surface-panel flex flex-col overflow-hidden transition-all duration-300 ${
              drawerOpen ? "lg:w-[380px]" : "lg:w-[84px]"
            }`}
          >
            <div className="flex items-center justify-between border-b border-line/80 px-4 py-4">
              <div className={`${drawerOpen ? "opacity-100" : "lg:opacity-0"} transition`}>
                <p className="text-xs uppercase tracking-[0.24em] text-muted">Quote drawer</p>
                <h2 className="text-lg text-ink">Pricing shell</h2>
              </div>
              <button className="surface-button-secondary !px-3 !py-2" onClick={onToggleDrawer}>
                {drawerOpen ? "Hide" : "Show"}
              </button>
            </div>

            {drawerOpen ? (
              <div className="flex flex-1 flex-col gap-4 p-4">
                <div className="rounded-[1.75rem] bg-accentSoft p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-muted">Projected subtotal</p>
                  <p className="mt-2 font-display text-4xl text-ink">{formatCurrency(subtotal)}</p>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    Placeholder total generated from the first pricing template to prove the shell can surface quote math later.
                  </p>
                </div>

                <SectionCard title="Quote summary" eyebrow="Placeholder totals" className="border-0 bg-background/70 shadow-none">
                  <div className="space-y-3">
                    <EmptyState
                      title="Quote breakdown placeholder"
                      description="Line items, service subtotals, exclusions, taxes, and copy-ready quote output will render here once pricing logic is implemented."
                    />
                    <div className="rounded-[1.5rem] border border-line bg-white p-4">
                      <p className="text-sm font-semibold text-ink">Address draft</p>
                      <p className="mt-2 text-sm text-muted">{propertyAddress || "Property address not set yet."}</p>
                    </div>
                  </div>
                </SectionCard>

                <button className="surface-button-primary mt-auto" onClick={() => void onSaveDraft()}>
                  Save starter draft
                </button>
                <p className="text-sm leading-6 text-muted">
                  {saveMessage ?? "Saving writes a mock estimate into shared local storage so the popup and recent activity list stay in sync."}
                </p>
              </div>
            ) : (
              <div className="flex flex-1 items-center justify-center p-3">
                <span className="surface-chip [writing-mode:vertical-rl] [text-orientation:mixed]">Quote drawer</span>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

export function EstimatorApp() {
  const [session, setSession] = useState<UserSession>();
  const [settings, setSettings] = useState<WorkspaceSettings>();
  const [recentProjects, setRecentProjects] = useState<RecentProjectMetadata[]>([]);
  const [propertyAddress, setPropertyAddress] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [saveMessage, setSaveMessage] = useState<string>();

  useEffect(() => {
    async function load() {
      const [{ session }, { settings }, { projects }] = await Promise.all([
        getSessionMessage(),
        getSettingsMessage(),
        loadRecentEstimatesMessage(5)
      ]);

      setSession(session);
      setSettings(settings);
      setRecentProjects(projects);
    }

    void load();
  }, []);

  const defaultPropertyAddress = useMemo(() => propertyAddress.trim() || "742 Evergreen Terrace", [propertyAddress]);

  async function handleSaveDraft() {
    const project = createStarterProject({
      propertyAddress: defaultPropertyAddress
    });

    const response = await saveEstimateDraftMessage(project);

    setSaveMessage(`Starter project ${response.projectId} saved locally.`);

    const { projects } = await loadRecentEstimatesMessage(5);

    setRecentProjects(projects);
  }

  return (
    <EstimatorView
      drawerOpen={drawerOpen}
      onPropertyAddressChange={setPropertyAddress}
      onSaveDraft={handleSaveDraft}
      onToggleDrawer={() => setDrawerOpen((current) => !current)}
      propertyAddress={propertyAddress}
      recentProjects={recentProjects}
      saveMessage={saveMessage}
      session={session}
      settings={settings}
    />
  );
}
