import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { EstimatorView } from "@/estimator/EstimatorApp";
import { DEFAULT_SESSION, DEFAULT_WORKSPACE_SETTINGS } from "@/shared/defaults";

describe("EstimatorView", () => {
  it("renders the estimator shell", () => {
    render(
      <EstimatorView
        drawerOpen
        onPropertyAddressChange={() => {}}
        onSaveDraft={async () => {}}
        onToggleDrawer={() => {}}
        propertyAddress=""
        recentProjects={[]}
        session={DEFAULT_SESSION}
        settings={DEFAULT_WORKSPACE_SETTINGS}
      />
    );

    expect(screen.getByText("Map canvas")).toBeInTheDocument();
    expect(screen.getAllByText("Quote drawer")[0]).toBeInTheDocument();
  });
});
