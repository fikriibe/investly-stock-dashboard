import React from "react";
import { render, screen } from "@testing-library/react";
import MyEmptyList from "./MyEmptyList";

describe("MyEmptyList", () => {
  it("renders the component correctly", () => {
    render(<MyEmptyList />);

    // Assert that the MyText component is rendered with the correct props and text content
    const textElement = screen.getByTestId("my-text-description-empty-list");
    expect(textElement).toHaveClass("text-xs");
    expect(textElement).toHaveClass("text-neutral-500");

    // Assert that the MyButton component is rendered with the correct props
    const buttonElement = screen.getByTestId("button");
    expect(buttonElement).toBeInTheDocument();
  });
});
