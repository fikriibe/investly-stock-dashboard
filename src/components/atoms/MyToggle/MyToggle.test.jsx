import { render, screen } from "@testing-library/react";
import MyToggle from "./MyToggle";

describe("MyToggle", () => {
  render(<MyToggle />);
  const toggle = screen.getByTestId("my-toggle");
  expect(toggle).toHaveClass("w-fit items-center cursor-pointer");
});
