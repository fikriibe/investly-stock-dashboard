import { render, fireEvent, screen } from "@testing-library/react";
import MyButton from "./MyButton";

test("renders button with correct label", () => {
  render(<MyButton label="Click me" />);
  const buttonElement = screen.getByText(/click me/i);
  expect(buttonElement).toBeInTheDocument();
});

test("calls onClick handler when button is clicked", () => {
  const onClickMock = jest.fn();
  render(<MyButton label="Click me" onClick={onClickMock} />);

  const buttonElement = screen.getByTestId("button");
  fireEvent.click(buttonElement);

  expect(onClickMock).toHaveBeenCalled();
});
