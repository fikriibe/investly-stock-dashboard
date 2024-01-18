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
  selected: { id: string; color: string }[];
  onSelect: (params: { id: string; tableName: Name; action: string }) => void;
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
    {
      onChange: ({ payload, type }) =>
        onSelect({ action: type, id: payload.id, tableName }),
    },
    { rowSelect: SelectTypes.MultiSelect }
  );

  const { theme, ids } = useMemo(() => {
    const KEY_ROW_HAVE_DATA = "can-select";
    return {
      ids: selected.map(({ id }) => id),
      theme: {
        BaseRow: `
    &:hover>td:has(.${KEY_ROW_HAVE_DATA}) {
      background-color:  ${getTwColor("neutral-700")};
    }
    &.row-select-clickable:not(:has(.${KEY_ROW_HAVE_DATA})) {
      cursor: auto
    }
    // TODO: taro di parent
    &.row-select-selected>td:first-of-type::after {
      content: '';
      position: absolute;
      left: 0;
      top:0;
      height:100%;
      width: 4px;
    }
    ${selected.map(
      ({ id, color }) => `
    &.row-select-selected:nth-of-type(${
      Number(id) + 1
    })>td:first-of-type::after {
      background-color: ${color}
    }
    `
    )}
    `,
      },
    };
  }, [selected]);

  return (
    <MyTable
      data={data}
      columns={columns}
      select={{ ...select, state: { id: "", ids } }}
      theme={theme}
    />
  );
};

export default FinancialTable;
