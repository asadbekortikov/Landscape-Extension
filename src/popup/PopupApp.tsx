import { useEffect, useState } from "react";

import { BrandMark } from "@/components/BrandMark";
import { SectionCard } from "@/components/SectionCard";
import type { RecentProjectMetadata, UserSession } from "@/shared/domain";
import { formatTimestamp } from "@/shared/formatters";
import { getSessionMessage, loadRecentEstimatesMessage, openEstimatorMessage } from "@/shared/messages";

interface PopupViewProps {
  session: UserSession;
  recentProjects: RecentProjectMetadata[];
  isOpening: boolean;
  error?: string;
  onOpenEstimator: () => Promise<void>;
  onOpenSettings: () => Promise<void>;
}

export function PopupView({
  session,
  recentProjects,
  isOpening,
  error,
  onOpenEstimator,
  onOpenSettings
}: PopupViewProps) {
  return (
    <div className="app-shell w-[380px] p-4">
      <div className="space-y-4">
        <div className="surface-panel p-5">
          <div className="mb-5 flex items-start justify-between gap-4">
            <BrandMark />
            <span className="surface-chip">{session.role}</span>
          </div>
          <div className="mb-4 space-y-1">
            <p className="text-sm font-semibold text-ink">{session.companyName}</p>
            <p className="text-sm text-muted">{session.email}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <button className="surface-button-primary" onClick={() => void onOpenEstimator()}>
              {isOpening ? "Opening..." : "Open estimator"}
            </button>
            <button className="surface-button-secondary" onClick={() => void onOpenSettings()}>
              Open settings
            </button>
          </div>
          {error ? <p className="mt-3 text-sm text-warning">{error}</p> : null}
        </div>

        <SectionCard title="Recent draft activity" eyebrow="Quick launch">
          <div className="space-y-3">
            {recentProjects.length ? (
              recentProjects.map((project) => (
                <div key={project.projectId} className="rounded-2xl border border-line bg-background/80 p-3">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-ink">{project.propertyAddress}</p>
                    <span className="surface-chip">{project.status}</span>
                  </div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted">
                    {project.zoneCount} zones saved
                  </p>
                  <p className="mt-2 text-sm text-muted">{formatTimestamp(project.updatedAt)}</p>
                </div>
              ))
            ) : (
              <p className="rounded-2xl border border-dashed border-line p-4 text-sm leading-6 text-muted">
                Saved estimates will appear here after the estimator writes local draft metadata.
              </p>
            )}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

export function PopupApp() {
  const [session, setSession] = useState<UserSession | null>(null);
  const [recentProjects, setRecentProjects] = useState<RecentProjectMetadata[]>([]);
  const [isOpening, setIsOpening] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    async function load() {
      try {
        const [{ session }, { projects }] = await Promise.all([
          getSessionMessage(),
          loadRecentEstimatesMessage(4)
        ]);

        setSession(session);
        setRecentProjects(projects);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Unable to load popup data.");
      }
    }

    void load();
  }, []);

  async function handleOpenEstimator() {
    setIsOpening(true);
    setError(undefined);

    try {
      await openEstimatorMessage();
      window.close();
    } catch (openError) {
      setError(openError instanceof Error ? openError.message : "Unable to open estimator.");
    } finally {
      setIsOpening(false);
    }
  }

  async function handleOpenSettings() {
    if (chrome.runtime?.openOptionsPage) {
      await chrome.runtime.openOptionsPage();
      window.close();
      return;
    }

    window.open("options.html", "_blank", "noopener,noreferrer");
  }

  if (!session) {
    return (
      <div className="app-shell flex w-[380px] items-center justify-center p-6">
        <div className="surface-panel w-full p-5">
          <p className="text-sm font-semibold text-ink">Preparing your workspace</p>
          <p className="mt-2 text-sm text-muted">Loading account context and recent draft metadata.</p>
        </div>
      </div>
    );
  }

  return (
    <PopupView
      error={error}
      isOpening={isOpening}
      onOpenEstimator={handleOpenEstimator}
      onOpenSettings={handleOpenSettings}
      recentProjects={recentProjects}
      session={session}
    />
  );
}
