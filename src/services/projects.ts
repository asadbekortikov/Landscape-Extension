import { createExtensionStorage, type ExtensionStorage } from "@/shared/storage";
import type { EstimateProject, RecentProjectMetadata } from "@/shared/domain";

export interface ProjectGateway {
  saveDraft(project: EstimateProject): Promise<void>;
  loadRecent(limit?: number): Promise<RecentProjectMetadata[]>;
}

export class LocalProjectGateway implements ProjectGateway {
  constructor(private readonly storage: ExtensionStorage = createExtensionStorage()) {}

  async saveDraft(project: EstimateProject): Promise<void> {
    await this.storage.saveEstimateDraft(project);
  }

  async loadRecent(limit?: number): Promise<RecentProjectMetadata[]> {
    return this.storage.listRecentProjects(limit);
  }
}
