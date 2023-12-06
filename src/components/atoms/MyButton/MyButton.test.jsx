import { render, screen, within } from "@testing-library/react";
import MyButton from "./MyButton";
import { BUTTON_CLASS, BUTTON_SIZES } from "./config";

describe("MyButton", () => {
  // Renders a button with default props when no props are passed
  it("should render a button with default props when no props are passed", () => {
    render(<MyButton />);
    const button = screen.getByTestId("button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("disabled:opacity-90");
    expect(button).toHaveClass("rounded-3xl");
    expect(button).toHaveClass("font-bold");
    expect(button).toHaveClass("primary");
    expect(button).toHaveClass("w-fit");
    expect(button).toHaveClass(BUTTON_CLASS.primary.primary);
    expect(within(button).getByTestId("content-button")).toHaveClass(
      BUTTON_SIZES.medium
    );
  });

  // Renders a button with custom size, variant, color, and text when props are passed
  it("should render a button with custom size, variant, color, and text when props are passed", () => {
    render(
      <MyButton size="large" variant="secondary" color="warning">
        Custom Button
      </MyButton>
    );
    const button = screen.getByTestId("button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("disabled:opacity-90");
    expect(button).toHaveClass("rounded-3xl");
    expect(button).toHaveClass("font-bold");
    expect(button).toHaveClass("secondary");
    expect(button).toHaveClass("w-fit");
    expect(button).toHaveClass(BUTTON_CLASS.secondary.warning);
    expect(within(button).getByTestId("content-button")).toHaveClass(
      BUTTON_SIZES.large
    );
    expect(button).toHaveTextContent("Custom Button");
  });

  // Renders a button with full width when isFull prop is true
  it("should render a button with full width when isFull prop is true", () => {
    render(<MyButton isFull />);
    const button = screen.getByTestId("button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("disabled:opacity-90");
    expect(button).toHaveClass("rounded-3xl");
    expect(button).toHaveClass("font-bold");
    expect(button).toHaveClass("primary");
    expect(button).toHaveClass("w-full");
    expect(button).toHaveClass(BUTTON_CLASS.primary.primary);
    expect(within(button).getByTestId("content-button")).toHaveClass(
      BUTTON_SIZES.medium
    );
  });

  // Renders a link when href prop is passed and not disabled
  it("should render a link when href prop is passed and not disabled", () => {
    render(
      <MyButton href="https://example.com" target="_blank">
        Link Button
      </MyButton>
    );
    const link = screen.getByTestId("button");
    expect(link).toBeInTheDocument();
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "https://example.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveClass("disabled:opacity-90");
    expect(link).toHaveClass("rounded-3xl");
    expect(link).toHaveClass("font-bold");
    expect(link).toHaveClass("primary");
    expect(link).toHaveClass("w-fit");
    expect(link).toHaveClass(BUTTON_CLASS.primary.primary);
    expect(within(link).getByTestId("content-button")).toHaveClass(
      BUTTON_SIZES.medium
    );
  });

  // Disables the button when disabled prop is true
  it("should disable the button when disabled prop is true", () => {
    render(<MyButton disabled />);
    const button = screen.getByTestId("button");
    expect(button).toBeInTheDocument();
    expect(button).toBeDisabled();
  });

  // Renders a button with secondary variant and border when variant prop is 'secondary'
  it("should render a button with secondary variant and border when variant prop is 'secondary'", () => {
    render(<MyButton variant="secondary" />);
    const button = screen.getByTestId("button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("disabled:opacity-90");
    expect(button).toHaveClass("rounded-3xl");
    expect(button).toHaveClass("font-bold");
    expect(button).toHaveClass("secondary");
    expect(button).toHaveClass("w-fit");
    expect(button).toHaveClass(BUTTON_CLASS.secondary.primary);
    expect(within(button).getByTestId("content-button")).toHaveClass(
      BUTTON_SIZES.medium
    );
    expect(button).toHaveClass("border");
  });

  // Renders a button with link variant and no background color or border when variant prop is 'link'
  it("should render a button with link variant and no background color or border when variant prop is 'link'", () => {
    render(<MyButton variant="link" />);
    const button = screen.getByTestId("button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("disabled:opacity-90");
    expect(button).toHaveClass("rounded-3xl");
    expect(button).toHaveClass("font-bold");
    expect(button).toHaveClass("link");
    expect(button).toHaveClass("w-fit");
    expect(button).toHaveClass(BUTTON_CLASS.link.primary);
    expect(button).not.toHaveClass("bg-");
    expect(button).not.toHaveClass("border");
  });

  // Renders a button with disabled style when disabled prop is true
  it("should render a button with disabled style when disabled prop is true", () => {
    render(<MyButton disabled />);
    const button = screen.getByTestId("button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("disabled:opacity-90");
  });

  // Renders a button with custom text and icon when children prop is passed
  it("should render a button with custom text and icon when children prop is passed", () => {
    render(
      <MyButton>
        <span>Custom Text</span>
        <svg>Custom Icon</svg>
      </MyButton>
    );
    const button = screen.getByTestId("button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Custom Text");
    expect(button).toContainHTML("<svg>Custom Icon</svg>");
  });

  // Render icon button
  it("should render a icon button", () => {
    render(
      <MyButton isIcon size="x-small">
        <svg>Custom Icon</svg>
      </MyButton>
    );
    const button = screen.getByTestId("button");
    expect(button).toBeInTheDocument();
    expect(screen.getByTestId("content-button")).toHaveClass("px-[6px]");
  });

  // Render button state loading
  it("should render a button state loading", () => {
    render(<MyButton isLoading>test loading</MyButton>);
    const spinnerButton = screen.getByTestId("spinner-button");
    expect(spinnerButton).toBeInTheDocument();
  });
});
