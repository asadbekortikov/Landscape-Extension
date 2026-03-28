import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { PopupView } from "@/popup/PopupApp";
import { DEFAULT_SESSION } from "@/shared/defaults";

describe("PopupView", () => {
  it("renders the launcher shell", () => {
    render(
      <PopupView
        isOpening={false}
        onOpenEstimator={async () => {}}
        onOpenSettings={async () => {}}
        recentProjects={[]}
        session={DEFAULT_SESSION}
      />
    );

    expect(screen.getByText("Open estimator")).toBeInTheDocument();
    expect(screen.getByText("Recent draft activity")).toBeInTheDocument();
  });
});
