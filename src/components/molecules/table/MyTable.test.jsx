import React from "react";
import { render, screen } from "@testing-library/react";
import MyTable from "./MyTable";
import { describe } from "node:test";
import { myTableCreateTemplate, myTableGenerateStyleColumn } from "./config";

jest.mock("@table-library/react-table-library/theme", () => ({
  useTheme: jest.fn(),
}));
jest.mock("@table-library/react-table-library/sort", () => ({
  useSort: jest.fn(),
}));

jest.mock("@table-library/react-table-library/compact", () => ({
  CompactTable: () => <table></table>,
}));

describe("MyTable", () => {
  // Arrange
  const data = [
    { id: 1, name: "John" },
    { id: 2, name: "Jane" },
  ];
  const columns = [
    { label: "ID", width: "250px", renderCell: () => null },
    { label: "Name", renderCell: () => null },
  ];
  it("should render CompactTable with provided data and columns", () => {
    // Act
    render(<MyTable data={data} columns={columns} />);

    // Assert
    expect(screen.getByTestId("myTable-container")).toHaveClass(
      "[&_td]:dark:bg-surface [&_th]:dark:bg-surface [&_th]:text-neutral-500"
    );
    expect(screen.getByRole("table")).toBeInTheDocument();
  });

  it("should generate table template", () => {
    expect(myTableCreateTemplate(columns)).toBe("250px 1fr");
  });

  it("should generate style column", () => {
    expect(myTableGenerateStyleColumn(columns)).toBe(
      "&:nth-of-type(1) {text-align: left;&>div>div {justify-content: flex-start;};}; &:nth-of-type(2) {text-align: left;&>div>div {justify-content: flex-start;};};"
    );
  });
});
