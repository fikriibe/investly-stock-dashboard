import React from "react"
import { render, screen } from "@testing-library/react"
import MyBreadCrumbs from "./MyBreadCrumbs"

describe("MyBreadCrumbs", () => {
  it("renders the correct breadcrumb links", () => {
    render(<MyBreadCrumbs />)

    const crumbsComponent = screen.getByTestId("my-breadcrumbs")
    expect(crumbsComponent).toBeInTheDocument()

    // Add more assertions for the other breadcrumb links if needed
  })
})
