import React from "react";
import { render, screen } from "@testing-library/react";
import MyAvatar from "./MyAvatar";

test("renders correct avatar based on type prop", () => {
  render(<MyAvatar type="theme" />);
  const themeAvatar = screen.getByAltText("my-avatar-theme");
  expect(themeAvatar).toBeInTheDocument();

  render(<MyAvatar type="photo" source="https://example.com/photo.jpg" />);
  const photoAvatar = screen.getByAltText("my-avatar-photo");
  expect(photoAvatar).toBeInTheDocument();

  render(<MyAvatar type="user" />);
  const userAvatar = screen.getByRole("my-icon");
  expect(userAvatar).toBeInTheDocument();
});
