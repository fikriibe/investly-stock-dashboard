import React from "react";
import { render, screen } from "@testing-library/react";
import MyEmptyList from "./MyEmptyList";

describe("MyEmptyList", () => {
  it("renders the component correctly", () => {
    render(<MyEmptyList />);

    // Assert that the MyText component is rendered with the correct props and text content
    const textElement = screen.getByTestId("my-text");
    expect(textElement).toHaveAttribute("variant", "paragraph-sm");
    expect(textElement).toHaveAttribute("color", "text-neutral-500");
    expect(textElement).toHaveAttribute("containerStyle", "my-3");
    expect(textElement).toHaveTextContent(
      "Whoops, system hiccup! No worries, we’ll have it up ASAP. Thanks for your patience!"
    );

    // Assert that the MyButton component is rendered with the correct props
    const buttonElement = screen.getByTestId("my-button");
    expect(buttonElement).toHaveAttribute("variant", "teriary");
    expect(buttonElement).toHaveAttribute("onClick");
  });
});
