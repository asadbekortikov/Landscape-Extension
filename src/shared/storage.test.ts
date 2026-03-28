import { describe, expect, it } from "vitest";
import { createStarterProject } from "@/shared/defaults";
import { ExtensionStorage, MemoryStore } from "@/shared/storage";

describe("ExtensionStorage", () => {
  it("saves and lists recent drafts", async () => {
    const storage = new ExtensionStorage(new MemoryStore());
    const firstProject = createStarterProject({ propertyAddress: "100 Maple Ave" });

    await storage.ensureSeedData();
    await storage.saveEstimateDraft(firstProject);

    const drafts = await storage.loadEstimateDrafts();
    const recent = await storage.listRecentProjects();

    expect(drafts).toHaveLength(1);
    expect(recent[0]?.propertyAddress).toBe("100 Maple Ave");
  });
});
