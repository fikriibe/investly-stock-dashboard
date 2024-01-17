import { MyTableColumn } from "@components/molecules/table";
import MyTable from "@components/molecules/table/MyTable";
import {
  FinancialAssetTableRow,
  TableName,
} from "@features/detail-stock/sections/financial/config";
import { useRowSelect } from "@table-library/react-table-library/select";
import { SelectTypes } from "@table-library/react-table-library/types";
import { getTwColor } from "@utils/color";
import { FC, useMemo } from "react";

interface Props<Name = TableName> {
  data: FinancialAssetTableRow[];
  columns: MyTableColumn<FinancialAssetTableRow>[];
  selected: Record<string, string>;
  onSelect: (id: string, tableName: Name) => void;
  tableName: Name;
}

const FinancialTable: FC<Props> = ({
  data,
  columns,
  selected,
  onSelect,
  tableName,
}) => {
  const select = useRowSelect(
    { nodes: data },
    { onChange: ({ payload }) => onSelect(payload.id, tableName) },
    { rowSelect: SelectTypes.MultiSelect }
  );

  const theme = useMemo(() => {
    const KEY_ROW_HAVE_DATA = "can-select";
    return {
      BaseRow: `
    &:hover>td:has(.${KEY_ROW_HAVE_DATA}) {
      background-color:  ${getTwColor("neutral-700")};
    }
    &.row-select-clickable:not(:has(.${KEY_ROW_HAVE_DATA})) {
      cursor: auto
    }
    // TODO: taro di parent
    &.row-select-selected>td:first-child::after {
      content: '';
      position: absolute;
      left: 0;
      top:0;
      height:100%;
      width: 4px;
    }
    ${Object.entries(selected).map(
      ([key, color]) => `
    &.row-select-selected:nth-child(${Number(key) + 1})>td:first-child::after {
      background-color: ${color}
    }
    `
    )}
    `,
    };
  }, [selected]);

  return (
    <MyTable
      data={data}
      columns={columns}
      select={{ ...select, state: { id: "", ids: Object.keys(selected) } }}
      theme={theme}
    />
  );
};

export default FinancialTable;
