import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { OptionsView } from "@/options/OptionsApp";
import { DEFAULT_WORKSPACE_SETTINGS } from "@/shared/defaults";

describe("OptionsView", () => {
  it("renders settings sections", () => {
    render(
      <OptionsView
        onFieldChange={() => {}}
        onSave={async () => {}}
        settings={DEFAULT_WORKSPACE_SETTINGS}
      />
    );

    expect(screen.getByText("Workspace profile")).toBeInTheDocument();
    expect(screen.getByText("Provider configuration")).toBeInTheDocument();
  });
});
