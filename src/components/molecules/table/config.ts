import { FC } from "react";

export type MyTableAlignCell = "left" | "right" | "center";

export interface MyTableColumn<T = any> {
  label: string;
  renderCell: FC<T>;
  width?: string;
  onSort?: (data: T[]) => T[] | unknown;
  pinLeft?: boolean;
  align?: MyTableAlignCell;
}

export function myTableCreateTemplate(columns: MyTableColumn[]) {
  return columns.map(({ width }) => width || "1fr").join(" ");
}

export function myTableGenerateStyleColumn(columns: MyTableColumn[]) {
  return columns
    .map(({ pinLeft, align = "left" }, index) => {
      const MAPPING_JUSTIFY = {
        left: "flex-start",
        center: "center",
        right: "flex-end",
      };
      let styles = `text-align: ${align};&>div>div {justify-content: ${MAPPING_JUSTIFY[align]};};`;
      if (pinLeft) {
        styles += "left: 0px;";
      }
      return `&:nth-of-type(${index + 1}) {${styles}};`;
    })
    .join(" ");
}
