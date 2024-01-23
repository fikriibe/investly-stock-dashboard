import { toPng } from "html-to-image";
import * as XLSX from "xlsx";

export async function downloadPng(
  node: HTMLElement,
  behavior: "download" | "getUrl",
  fileName?: string
) {
  if (!node) {
    console.warn("Element not found");
    return;
  }
  try {
    const dataUrl = await toPng(node);
    if (behavior === "download") {
      const linkElement = document.createElement("a");
      linkElement.href = dataUrl;
      linkElement.download = fileName || `image.png`;
      document.body.appendChild(linkElement);
      linkElement.click();
      document.body.removeChild(linkElement);
    } else {
      return dataUrl;
    }
  } catch (error) {
    console.warn(`Something wrong when downloading the image: ${error}`);
  }
}

export function downloadExcel(data: unknown[], fileName?: string) {
  // Create a new workbook
  const workbook = XLSX.utils.book_new();

  // Convert the data to a worksheet
  const worksheet = XLSX.utils.json_to_sheet(data);

  // Add the worksheet to the workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet 1");

  // Save the workbook to an Excel file
  XLSX.writeFile(workbook, `${fileName ?? "exported-data"}.xlsx`);
}
