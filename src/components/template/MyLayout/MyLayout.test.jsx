import MyLayout from "./MyLayout";
import { render, screen } from "@testing-library/react";

describe("MyLayout", () => {
  // Renders the children component.
  it("should render children component", () => {
    // Arrange
    const children = <div>Test Children</div>;
    const desc = "Test Description";
    const title = "Test Title";

    // Act
    render(
      <MyLayout desc={desc} title={title}>
        {children}
      </MyLayout>
    );

    // Assert
    expect(screen.getByText("Test Children")).toBeInTheDocument();
  });
});
