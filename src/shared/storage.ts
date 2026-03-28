import { MAX_RECENT_PROJECTS, STORAGE_KEYS } from "@/shared/constants";
import { DEFAULT_SESSION, DEFAULT_WORKSPACE_SETTINGS } from "@/shared/defaults";
import type { EstimateProject, RecentProjectMetadata, UserSession, WorkspaceSettings } from "@/shared/domain";

export interface StorageAreaLike {
  get(keys: string | string[] | Record<string, unknown>): Promise<Record<string, unknown>>;
  set(items: Record<string, unknown>): Promise<void>;
  remove(keys: string | string[]): Promise<void>;
}

export interface KeyValueStore {
  get<T>(key: string): Promise<T | undefined>;
  set<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
}

export class ChromeLocalStore implements KeyValueStore {
  constructor(private readonly storageArea: StorageAreaLike) {}

  async get<T>(key: string): Promise<T | undefined> {
    const items = await this.storageArea.get(key);
    return items[key] as T | undefined;
  }

  async set<T>(key: string, value: T): Promise<void> {
    await this.storageArea.set({ [key]: value });
  }

  async remove(key: string): Promise<void> {
    await this.storageArea.remove(key);
  }
}

export class MemoryStore implements KeyValueStore {
  private readonly state = new Map<string, unknown>();

  async get<T>(key: string): Promise<T | undefined> {
    return this.state.get(key) as T | undefined;
  }

  async set<T>(key: string, value: T): Promise<void> {
    this.state.set(key, value);
  }

  async remove(key: string): Promise<void> {
    this.state.delete(key);
  }
}

const memoryFallback = new MemoryStore();

export function getDefaultKeyValueStore(): KeyValueStore {
  if (typeof chrome !== "undefined" && chrome.storage?.local) {
    return new ChromeLocalStore(chrome.storage.local as StorageAreaLike);
  }

  return memoryFallback;
}

export class ExtensionStorage {
  constructor(private readonly store: KeyValueStore) {}

  async ensureSeedData(): Promise<void> {
    const currentSession = await this.store.get<UserSession>(STORAGE_KEYS.userSession);
    const currentSettings = await this.store.get<WorkspaceSettings>(STORAGE_KEYS.workspaceSettings);

    if (!currentSession) {
      await this.store.set(STORAGE_KEYS.userSession, DEFAULT_SESSION);
    }

    if (!currentSettings) {
      await this.store.set(STORAGE_KEYS.workspaceSettings, DEFAULT_WORKSPACE_SETTINGS);
    }
  }

  async getWorkspaceSettings(): Promise<WorkspaceSettings> {
    const stored = await this.store.get<WorkspaceSettings>(STORAGE_KEYS.workspaceSettings);
    return {
      ...DEFAULT_WORKSPACE_SETTINGS,
      ...stored,
      pricingTemplates: stored?.pricingTemplates ?? DEFAULT_WORKSPACE_SETTINGS.pricingTemplates
    };
  }

  async saveWorkspaceSettings(settings: WorkspaceSettings): Promise<void> {
    await this.store.set(STORAGE_KEYS.workspaceSettings, settings);
  }

  async getSession(): Promise<UserSession> {
    return (await this.store.get<UserSession>(STORAGE_KEYS.userSession)) ?? DEFAULT_SESSION;
  }

  async saveSession(session: UserSession): Promise<void> {
    await this.store.set(STORAGE_KEYS.userSession, session);
  }

  async loadEstimateDrafts(): Promise<EstimateProject[]> {
    return (await this.store.get<EstimateProject[]>(STORAGE_KEYS.estimateProjects)) ?? [];
  }

  async saveEstimateDraft(project: EstimateProject): Promise<void> {
    const projects = await this.loadEstimateDrafts();
    const nextProjects = [project, ...projects.filter((item) => item.id !== project.id)];

    await this.store.set(STORAGE_KEYS.estimateProjects, nextProjects);
    await this.store.set(STORAGE_KEYS.recentProjects, this.toRecentProjects(nextProjects));
  }

  async listRecentProjects(limit = MAX_RECENT_PROJECTS): Promise<RecentProjectMetadata[]> {
    const current = await this.store.get<RecentProjectMetadata[]>(STORAGE_KEYS.recentProjects);
    if (current?.length) {
      return current.slice(0, limit);
    }

    return this.toRecentProjects(await this.loadEstimateDrafts()).slice(0, limit);
  }

  private toRecentProjects(projects: EstimateProject[]): RecentProjectMetadata[] {
    return projects
      .map((project) => ({
        projectId: project.id,
        propertyAddress: project.propertyAddress,
        updatedAt: project.updatedAt,
        zoneCount: project.zones.length,
        status: project.status
      }))
      .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt))
      .slice(0, MAX_RECENT_PROJECTS);
  }
}

export function createExtensionStorage(store: KeyValueStore = getDefaultKeyValueStore()): ExtensionStorage {
  return new ExtensionStorage(store);
}
