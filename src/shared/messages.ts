import type { EstimateProject, RecentProjectMetadata, UserSession, WorkspaceSettings } from "@/shared/domain";

export const MESSAGE_TYPES = {
  OPEN_ESTIMATOR: "OPEN_ESTIMATOR",
  GET_SESSION: "GET_SESSION",
  GET_SETTINGS: "GET_SETTINGS",
  SAVE_ESTIMATE_DRAFT: "SAVE_ESTIMATE_DRAFT",
  LOAD_RECENT_ESTIMATES: "LOAD_RECENT_ESTIMATES"
} as const;

export type MessageType = (typeof MESSAGE_TYPES)[keyof typeof MESSAGE_TYPES];

export interface ExtensionRequestMap {
  OPEN_ESTIMATOR: { type: "OPEN_ESTIMATOR" };
  GET_SESSION: { type: "GET_SESSION" };
  GET_SETTINGS: { type: "GET_SETTINGS" };
  SAVE_ESTIMATE_DRAFT: { type: "SAVE_ESTIMATE_DRAFT"; project: EstimateProject };
  LOAD_RECENT_ESTIMATES: { type: "LOAD_RECENT_ESTIMATES"; limit?: number };
}

export interface ExtensionResponseMap {
  OPEN_ESTIMATOR: { url: string };
  GET_SESSION: { session: UserSession };
  GET_SETTINGS: { settings: WorkspaceSettings };
  SAVE_ESTIMATE_DRAFT: { saved: true; projectId: string };
  LOAD_RECENT_ESTIMATES: { projects: RecentProjectMetadata[] };
}

export type ExtensionRequest = ExtensionRequestMap[keyof ExtensionRequestMap];

export function isExtensionRequest(value: unknown): value is ExtensionRequest {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as { type?: string };
  return Object.values(MESSAGE_TYPES).includes(candidate.type as MessageType);
}

export async function sendExtensionMessage<T extends keyof ExtensionRequestMap>(
  message: ExtensionRequestMap[T]
): Promise<ExtensionResponseMap[T]> {
  if (!chrome.runtime?.sendMessage) {
    throw new Error("Chrome runtime messaging is unavailable.");
  }

  return chrome.runtime.sendMessage(message) as Promise<ExtensionResponseMap[T]>;
}

export function openEstimatorMessage() {
  return sendExtensionMessage<"OPEN_ESTIMATOR">({ type: MESSAGE_TYPES.OPEN_ESTIMATOR });
}

export function getSessionMessage() {
  return sendExtensionMessage<"GET_SESSION">({ type: MESSAGE_TYPES.GET_SESSION });
}

export function getSettingsMessage() {
  return sendExtensionMessage<"GET_SETTINGS">({ type: MESSAGE_TYPES.GET_SETTINGS });
}

export function saveEstimateDraftMessage(project: EstimateProject) {
  return sendExtensionMessage<"SAVE_ESTIMATE_DRAFT">({
    type: MESSAGE_TYPES.SAVE_ESTIMATE_DRAFT,
    project
  });
}

export function loadRecentEstimatesMessage(limit?: number) {
  return sendExtensionMessage<"LOAD_RECENT_ESTIMATES">({
    type: MESSAGE_TYPES.LOAD_RECENT_ESTIMATES,
    limit
  });
}
