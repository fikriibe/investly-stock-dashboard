import { render, screen } from "@testing-library/react";
import React from "react";
import MyIcon from "./MyIcon";

test("renders the correct icon", () => {
  render(<MyIcon name="user" size={24} fill="neutral-500" />);

  // Check if the icon element is rendered
  const iconElement = screen.getByRole("my-icon");
  expect(iconElement).toBeInTheDocument();

  expect(iconElement).toHaveAttribute("height", "24");
  expect(iconElement).toHaveAttribute("width", "24");
});
