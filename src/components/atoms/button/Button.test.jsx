import { render, fireEvent, screen } from "@testing-library/react";
import Button from "./Button";

test("renders button with correct label", () => {
  render(<Button label="Click me" />);
  const buttonElement = screen.getByText(/click me/i);
  expect(buttonElement).toBeInTheDocument();
});

test("calls onClick handler when button is clicked", () => {
  const onClickMock = jest.fn();
  render(<Button label="Click me" onClick={onClickMock} />);

  const buttonElement = screen.getByTestId("button");
  fireEvent.click(buttonElement);

  expect(onClickMock).toHaveBeenCalled();
});
