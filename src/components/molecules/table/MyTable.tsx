import { MyIcon } from "@components/atoms";
import { CompactTable } from "@table-library/react-table-library/compact";
import { useSort } from "@table-library/react-table-library/sort";
import { useTheme } from "@table-library/react-table-library/theme";
import {
  MyTableColumn,
  myTableCreateTemplate,
  myTableGenerateStyleColumn,
} from "./config";
import { useCallback } from "react";

interface Props<T> {
  data: T[];
  columns: MyTableColumn<T>[];
  sorting?: (data: T[], onSort: (data: T[]) => void) => void;
  isLoading?: boolean;

  // sorting: {
  //   sort: "asc" | "desc";
  //   order_by: null | string;
  //   onClick: (selector: string) => void;
  // };
}

function TableExample<T extends { id: string; [x: string]: any }>({
  data,
  columns,
  sorting,
  isLoading,
}: Props<T>) {
  const themes = useTheme({
    HeaderCell: `
      font-family: "Inter", sans-serif;
      font-size: 12px;
      font-weight: 400;
      text-align:center;
      height: 42px;
      &:active: {
        font-weight: 400;
      }
    `,
    Cell: `
      min-height: 42px
    `,
    Table: `
    --data-table-library_grid-template-columns:  ${myTableCreateTemplate(
      columns
    )} !important;
    `,
    BaseCell: `
    border-bottom: 1px solid #383842;
    padding-right: 16px;
    padding-left: 16px;
    ${myTableGenerateStyleColumn(columns)}
    `,
  });

  const sort = useSort(
    { nodes: data },
    {
      onChange: ({ payload: { options, value } }) =>
        sorting?.(data, options.sortFns[value.sortKey]),
    },
    {
      sortIcon: {
        iconDefault: <MyIcon name="arrow-up-down" width={16} height={16} />,
        iconDown: (
          <MyIcon name="ascending" width={16} height={16} fill="white" />
        ),
        iconUp: (
          <MyIcon name="descending" width={16} height={16} fill="white" />
        ),
      },
      sortFns: columns.reduce((acc, data) => {
        if (!data.onSort) {
          return acc;
        }
        return { ...acc, [data.label]: data.onSort };
      }, {}),
    }
  );

  const renderLoading = useCallback(
    () => (
      <div className="animate-pulse w-full h-5 rounded-sm bg-neutral-300" />
    ),
    []
  );

  const _columns = columns.map(
    ({ width, onSort, label, renderCell, ...other }) => ({
      ...other,
      label,
      sort: !!onSort ? { sortKey: label } : undefined,
      renderCell: isLoading ? renderLoading : renderCell,
    })
  );

  return (
    <div
      data-testid="myTable-container"
      className="[&_td]:dark:bg-surface [&_th]:dark:bg-surface [&_th]:text-neutral-500 h-full"
    >
      <CompactTable
        data={{ nodes: data }}
        columns={_columns}
        theme={themes}
        sort={sort}
        layout={{ custom: true, horizontalScroll: true, fixedHeader: true }}
      />
    </div>
  );
}

export default TableExample;
