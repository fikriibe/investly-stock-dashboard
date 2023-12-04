import { render, screen } from "@testing-library/react"
import MyDivider from "./MyDivider"

describe("MyDivider", () => {
  it("renders the divider with the correct style", () => {
    render(<MyDivider />)
    const divider = screen.getByTestId("my-divider")

    // Add your assertions here to test the style of the divider
    expect(divider).toHaveClass("border-b")
    expect(divider).toHaveClass("border-neutral-700")
    expect(divider).toHaveClass("h-[1px]")
    expect(divider).toHaveClass("w-full")
  })

  it("renders the divider with the correct style when direction is 'vertical'", () => {
    render(<MyDivider direction="vertical" />)
    const divider = screen.getByTestId("my-divider")

    // Add your assertions here to test the style of the vertical divider
    expect(divider).toHaveClass("border-b")
    expect(divider).toHaveClass("border-neutral-700")
    expect(divider).toHaveClass("w-[1px]")
    expect(divider).toHaveClass("h-full")
  })

  it("renders the divider with the correct style when variant is 'dashed'", () => {
    render(<MyDivider variant="dashed" />)
    const divider = screen.getByTestId("my-divider")

    // Add your assertions here to test the style of the dashed divider
    expect(divider).toHaveClass("border-b")
    expect(divider).toHaveClass("border-neutral-600")
    expect(divider).toHaveClass("border-dashed")
    expect(divider).toHaveClass("h-[1px]")
    expect(divider).toHaveClass("w-full")
  })

  // Add more test cases as needed for other variants or scenarios
})
