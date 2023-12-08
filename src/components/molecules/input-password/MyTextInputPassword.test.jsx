import { render, screen, fireEvent } from "@testing-library/react";
import MyTextInputPassword from "./MyTextInputPassword";

// Renders a MyTextInput component with a password type input and a right icon button
it("should render a MyTextInput component with a password type input and a right icon button", () => {
  render(
    <MyTextInputPassword
      id="password"
      label="Password"
      initialShowPass={false}
    />
  );
  const inputElement = screen.getByLabelText("Password");
  const iconButtonElement = screen.getByTestId("button-visible");
  expect(inputElement).toBeInTheDocument();
  expect(inputElement).toHaveAttribute("type", "password");
  expect(iconButtonElement).toBeInTheDocument();
});

// Clicking on the right icon button toggles the input type between password and text
it("should toggle the input type between password and text when clicking on the right icon button", () => {
  render(
    <MyTextInputPassword
      id="password"
      label="Password"
      type="text"
      initialShowPass
    />
  );
  const inputElement = screen.getByLabelText("Password");
  const iconButtonElement = screen.getByTestId("button-visible");
  expect(inputElement).toHaveAttribute("type", "text");
  fireEvent.click(iconButtonElement);
  expect(inputElement).toHaveAttribute("type", "password");
});
