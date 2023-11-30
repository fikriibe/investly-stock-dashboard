import React from "react"
import { render, screen, fireEvent } from "@testing-library/react"
import MyBadge from "./MyBadge"

test("renders MyBadge component", () => {
  render(<MyBadge variant="primary">Badge</MyBadge>)
  const badgeElement = screen.getByText("Badge")
  expect(badgeElement).toBeInTheDocument()
})

test("renders MyBadge component with left icon", () => {
  render(
    <MyBadge variant="secondary" leftIcon="user">
      Badge
    </MyBadge>
  )
  const iconElement = screen.getByTestId("my-icon")
  expect(iconElement).toBeInTheDocument()
})

test("calls onClick handler when MyBadge is clicked", () => {
  const onClickMock = jest.fn()
  render(
    <MyBadge variant="tertiary" onClick={onClickMock}>
      Badge
    </MyBadge>
  )
  const badgeElement = screen.getByText("Badge")
  fireEvent.click(badgeElement)
  expect(onClickMock).toHaveBeenCalledTimes(1)
})
