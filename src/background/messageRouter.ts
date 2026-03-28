import { EXTENSION_ROUTES } from "@/shared/constants";
import { createExtensionStorage, type ExtensionStorage } from "@/shared/storage";
import type { ExtensionRequest, ExtensionRequestMap, ExtensionResponseMap } from "@/shared/messages";

export interface RouterDependencies {
  storage: ExtensionStorage;
  openEstimatorPage: () => Promise<string>;
}

export function createRouterDependencies(): RouterDependencies {
  return {
    storage: createExtensionStorage(),
    openEstimatorPage: async () => {
      const url = chrome.runtime.getURL(EXTENSION_ROUTES.estimator);
      await chrome.tabs.create({ url });
      return url;
    }
  };
}

export async function routeExtensionMessage<T extends keyof ExtensionRequestMap>(
  message: ExtensionRequestMap[T],
  dependencies: RouterDependencies = createRouterDependencies()
): Promise<ExtensionResponseMap[T]> {
  await dependencies.storage.ensureSeedData();

  switch (message.type) {
    case "OPEN_ESTIMATOR": {
      const url = await dependencies.openEstimatorPage();
      return { url } as ExtensionResponseMap[T];
    }
    case "GET_SESSION": {
      const session = await dependencies.storage.getSession();
      return { session } as ExtensionResponseMap[T];
    }
    case "GET_SETTINGS": {
      const settings = await dependencies.storage.getWorkspaceSettings();
      return { settings } as ExtensionResponseMap[T];
    }
    case "SAVE_ESTIMATE_DRAFT": {
      await dependencies.storage.saveEstimateDraft(message.project);
      return { saved: true, projectId: message.project.id } as ExtensionResponseMap[T];
    }
    case "LOAD_RECENT_ESTIMATES": {
      const projects = await dependencies.storage.listRecentProjects(message.limit);
      return { projects } as ExtensionResponseMap[T];
    }
    default: {
      const exhaustiveCheck: never = message;
      throw new Error(`Unhandled extension message: ${JSON.stringify(exhaustiveCheck)}`);
    }
  }
}

export async function safelyRouteExtensionMessage(
  message: ExtensionRequest,
  dependencies?: RouterDependencies
): Promise<unknown> {
  return routeExtensionMessage(message as never, dependencies ?? createRouterDependencies());
}
