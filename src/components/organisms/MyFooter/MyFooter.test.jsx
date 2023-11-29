import { render, screen } from "@testing-library/react";
import MyFooter from "./MyFooter";

test("renders MyFooter component", () => {
  render(<MyFooter />);

  // Check if the Investly logo is rendered
  const logoElement = screen.getByAltText("investly-logo");
  expect(logoElement).toBeInTheDocument();

  // Check if the footer sections are rendered
  const section1Element = screen.getByText("PT. Investasi Cerdas Bersama");
  expect(section1Element).toBeInTheDocument();

  const section2Element = screen.getByText("Get investly app");
  expect(section2Element).toBeInTheDocument();

  // ... Add more assertions as needed for other elements in your footer component
});
