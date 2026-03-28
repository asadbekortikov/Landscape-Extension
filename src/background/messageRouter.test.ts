import { describe, expect, it } from "vitest";
import { routeExtensionMessage } from "@/background/messageRouter";
import { createStarterProject } from "@/shared/defaults";
import { ExtensionStorage, MemoryStore } from "@/shared/storage";

describe("routeExtensionMessage", () => {
  it("opens the estimator route through the dependency seam", async () => {
    const storage = new ExtensionStorage(new MemoryStore());
    const response = await routeExtensionMessage<"OPEN_ESTIMATOR">(
      { type: "OPEN_ESTIMATOR" },
      {
        storage,
        openEstimatorPage: async () => "chrome-extension://test/estimator.html"
      }
    );

    expect(response.url).toContain("estimator.html");
  });

  it("saves draft messages through shared storage", async () => {
    const storage = new ExtensionStorage(new MemoryStore());
    const project = createStarterProject({ propertyAddress: "42 Cedar Lane" });

    const response = await routeExtensionMessage<"SAVE_ESTIMATE_DRAFT">(
      { type: "SAVE_ESTIMATE_DRAFT", project },
      {
        storage,
        openEstimatorPage: async () => "chrome-extension://test/estimator.html"
      }
    );

    const recent = await storage.listRecentProjects();

    expect(response.saved).toBe(true);
    expect(recent[0]?.propertyAddress).toBe("42 Cedar Lane");
  });
});
