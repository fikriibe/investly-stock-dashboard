import React from "react";
import { render, screen } from "@testing-library/react";
import MyBreadCrumbs from "./MyBreadCrumbs";
const mockBreadcrumbs = [
  { title: "Page 1", path: "/page1" },
  { title: "Page 2", path: "/page2" },
];

describe("MyBreadCrumbs", () => {
  it("renders the correct breadcrumbs", () => {
    render(<MyBreadCrumbs breadcrumbs={mockBreadcrumbs} />);

    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Page 1")).toBeInTheDocument();
    expect(screen.getByText("Page 2")).toBeInTheDocument();
  });

  it("renders the correct number of breadcrumbs", () => {
    render(<MyBreadCrumbs breadcrumbs={mockBreadcrumbs} />);

    const breadcrumbItems = screen.getAllByRole("listitem");
    expect(breadcrumbItems).toHaveLength(3);
  });
});
