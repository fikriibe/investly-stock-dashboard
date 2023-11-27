import { render, screen } from "@testing-library/react";
import MyHeader from "./MyHeader";

test("renders MyHeader component", () => {
  render(<MyHeader />);

  // Check if the Investly logo is rendered
  const logoElement = screen.getByAltText("investly-logo");
  expect(logoElement).toBeInTheDocument();

  // Check if the search input is rendered
  const inputElement = screen.getByPlaceholderText("Search Asset");
  expect(inputElement).toBeInTheDocument();

  // Check if the MyAvatar component is rendered
  const avatarElement = screen.getByRole("button");
  expect(avatarElement).toBeInTheDocument();
});
