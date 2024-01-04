import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import MySearchInput from "./MySearchInput";

describe("MySearchInput", () => {
  it("renders without errors", () => {
    render(<MySearchInput />);
    // You can add additional assertions here to verify that the component renders correctly
  });

  it("calls onReset when the reset button is clicked", () => {
    const onResetMock = jest.fn();
    render(<MySearchInput showReset handleReset={onResetMock} />);

    fireEvent.click(screen.getByTestId("reset-button"));

    expect(onResetMock).toHaveBeenCalledTimes(1);
  });
});
