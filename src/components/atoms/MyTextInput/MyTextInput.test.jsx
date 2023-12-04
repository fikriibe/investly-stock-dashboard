import { render, screen } from "@testing-library/react";
import MyTextInput from "./MyTextInput";
describe("MyTextInput", () => {
  it("should render a TextInput", () => {
    render(<MyTextInput id="test" />);
    expect(screen.getByTestId("test")).toBeInTheDocument();
  });

  // Renders a TextInput component with given props
  it("should render a TextInput component have label", () => {
    // Define test props
    const props = {
      id: "test-id",
      label: "Test Label",
    };

    render(<MyTextInput {...props} />);

    expect(screen.getByLabelText(props.label)).toBeInTheDocument();
  });

  //   // Renders a MyIcon component with given icon prop
  it("should render a MyIcon component with given icon prop", () => {
    // Define test props
    const props = {
      id: "test-id",
      icon: () => <div data-testid="icon">icon</div>,
    };

    // Invoke the code-under-test
    render(<MyTextInput {...props} />);

    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });
});
