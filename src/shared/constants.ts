export const STORAGE_KEYS = {
  workspaceSettings: "workspace-settings",
  userSession: "user-session",
  estimateProjects: "estimate-projects",
  recentProjects: "recent-projects"
} as const;

export const EXTENSION_ROUTES = {
  popup: "popup.html",
  options: "options.html",
  estimator: "estimator.html"
} as const;

export const MAX_RECENT_PROJECTS = 5;
