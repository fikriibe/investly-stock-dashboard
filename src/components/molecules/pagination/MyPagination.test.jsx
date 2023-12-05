import React from "react"
import { render, fireEvent, screen } from "@testing-library/react"
import MyPagination from "./MyPagination"

describe("MyPagination", () => {
  test("renders the correct number beyond 7 pages", () => {
    render(<MyPagination totalPages={10} />)
    const pageButtons = screen.getAllByTestId("page-button")
    expect(pageButtons.length).toBe(7)
  })
  test("renders the correct number below 7 page", () => {
    render(<MyPagination totalPages={7} />)
    const pageButtons = screen.getAllByTestId("page-button")
    expect(pageButtons.length).toBe(7)
  })

  test("calls the onPageChange callback when a page button is clicked", () => {
    const onPageChange = jest.fn()
    render(<MyPagination totalPages={5} onPageChange={onPageChange} />)
    const pageButton = screen.getByText("3")
    fireEvent.click(pageButton)
    expect(onPageChange).toHaveBeenCalledWith(3)
  })

  test("disables the left button when on the first page", () => {
    render(<MyPagination totalPages={5} />)
    const leftButton = screen.getByTestId("chevron-left-button")
    expect(leftButton).toBeDisabled()
  })

  test("disables the right button when on the last page", () => {
    render(<MyPagination totalPages={5} currentPage={5} />)
    const rightButton = screen.getByTestId("chevron-right-button")
    expect(rightButton).toBeDisabled()
  })
})
