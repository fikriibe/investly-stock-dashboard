import React from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import MyTabs from "./MyTabs"

const dataTabs = [
  {
    title: "Overview",
    children: <span>TES</span>,
  },
  {
    title: "Performance",
    children: <span>TES 2</span>,
  },
]

describe("MyTabs component", () => {
  it("renders without errors", () => {
    render(<MyTabs data={dataTabs} />)
    const tabsComponent = screen.getByTestId("my-tabs")
    expect(tabsComponent).toBeInTheDocument()
  })

  it("changes tab on click", async () => {
    render(<MyTabs data={dataTabs} />)
    const tab1 = screen.getByText("Overview")
    const tab2 = screen.getByText("Performance")

    await userEvent.click(tab2)

    expect(tab1).not.toHaveClass("active")
    expect(tab2).toHaveClass("active")
  })
})
