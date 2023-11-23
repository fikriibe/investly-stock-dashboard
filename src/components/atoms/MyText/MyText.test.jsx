import { render, screen } from "@testing-library/react";
import MyText from "./MyText";

test("Render MyText", () => {
  render(<MyText>Test text</MyText>);
  const textElement = screen.getByText(/test text/i);
  expect(textElement).toBeInTheDocument();
});
