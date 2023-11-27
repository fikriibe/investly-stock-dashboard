import React from "react";
import { render, screen } from "@testing-library/react";
import MyChart, { defaultOptions } from "./MyChart";

// Mock Highcharts module to avoid issues with rendering
jest.mock("highcharts/highstock", () => ({
  chart: jest.fn(),
  series: jest.fn(),
}));

// Mock Highcharts accessibility
jest.mock("highcharts/modules/accessibility", jest.fn);

// Mock HighchartsReact component
jest.mock("highcharts-react-official", () => {
  return function mocked({ options }) {
    return <div>{JSON.stringify(options)}</div>;
  };
});

describe("MyChart", () => {
  it("renders with provided options and id", () => {
    const options = {
      series: [
        {
          data: [1, 2, 3, 4, 5],
        },
      ],
    };

    const id = "test-chart";
    render(<MyChart id={id} options={options} className="p-4" />);

    // Ensure the chart container is rendered
    const chartContainer = screen.getByTestId(id);
    expect(chartContainer).toBeInTheDocument();

    // Assert that the HighchartsReact component receives the correct options
    const mockOptions = screen.getByText(
      JSON.stringify({ ...defaultOptions, ...options })
    );
    expect(mockOptions).toBeInTheDocument();
  });

  // Add more test cases as needed for different scenarios

  // Example: Test user interaction if applicable
  it("handles user interaction correctly", () => {
    const options = {
      series: [
        {
          data: [1, 2, 3, 4, 5],
        },
      ],
    };

    const id = "test-chart";
    render(<MyChart id={id} options={options} className="p-4" />);
  });
});
