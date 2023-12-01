import React from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import MyFilter from "./MyFilter"

test("renders MyFilter component", () => {
  render(<MyFilter />)
  const filterElement = screen.getByTestId("my-filter")
  expect(filterElement).toBeInTheDocument()
})

test("renders MyFilter component with children", () => {
  render(<MyFilter>Filter</MyFilter>)
  const filterElement = screen.getByText("Filter")
  expect(filterElement).toBeInTheDocument()
})

test("renders MyFilter component with left icon", () => {
  render(<MyFilter leftIcon="user">Label</MyFilter>)
  const iconElement = screen.getByTestId("my-icon")
  expect(iconElement).toBeInTheDocument()
})

test("renders MyFilter component with right icon", () => {
  render(<MyFilter rightIcon="user">Label</MyFilter>)
  const iconElement = screen.getByTestId("my-icon")
  expect(iconElement).toBeInTheDocument()
})

test("renders MyFilter component with onClick function", () => {
  const onClickMock = jest.fn()
  render(<MyFilter onClick={onClickMock}>Label</MyFilter>)
  const filter = screen.getByTestId("my-filter")
  fireEvent.click(filter)
  expect(onClickMock).toHaveBeenCalledTimes(1)
})
