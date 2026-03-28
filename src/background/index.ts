import { isExtensionRequest } from "@/shared/messages";
import { createExtensionStorage } from "@/shared/storage";
import { safelyRouteExtensionMessage } from "@/background/messageRouter";

const storage = createExtensionStorage();

chrome.runtime.onInstalled.addListener(async () => {
  await storage.ensureSeedData();
});

chrome.runtime.onStartup?.addListener(async () => {
  await storage.ensureSeedData();
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!isExtensionRequest(message)) {
    return false;
  }

  safelyRouteExtensionMessage(message)
    .then((response) => sendResponse(response))
    .catch((error: Error) => sendResponse({ error: error.message }));

  return true;
});
