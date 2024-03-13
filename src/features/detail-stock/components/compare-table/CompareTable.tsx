import { MyButton, MyIcon, MyText, MyTextInput } from "@components/atoms";
import {
  Body,
  Cell,
  Header,
  HeaderCell,
  HeaderRow,
  Row,
  Table,
} from "@table-library/react-table-library/table";
import { useTheme } from "@table-library/react-table-library/theme";
import { getTwColor } from "@utils/color";
import { FC, useCallback, useMemo, useRef } from "react";
import useFilterCompareTable from "./useFilter";
import { IconName } from "@components/atoms/MyIcon/MyIcon";

export type Column<T> = {
  label: string;
  renderHeader?: FC<{ label: string }>;
  renderCell?: FC<T>;
  minWidth?: string;
  width?: string;
  search?: {
    onFilter: (q: string, data: T) => boolean;
    placeholder: string;
    startIcon?: IconName;
  };
};

interface Props<T> {
  column: Column<T>[];
  data: T[];
  onAddMetrics?: () => void;
}

function CompareTable<T extends { id: string; name: string; code: string }>({
  column,
  data,
  onAddMetrics,
}: Props<T>) {
  const baseColumn = useRef<Column<T>[]>([
    {
      label: "Name",
      renderCell: ({ code, name }: T) => (
        <div>
          <MyText variant="heading-sm">{code}</MyText>
          <MyText variant="paragraph-sm">{name}</MyText>
        </div>
      ),
      minWidth: "272px",
      search: {
        placeholder: "Search value",
        onFilter: (q: string, { code, name }: T) => {
          q = q.toLocaleLowerCase();
          return (
            code.toLocaleLowerCase().includes(q) ||
            name.toLocaleLowerCase().includes(q)
          );
        },
        startIcon: "search",
      },
    },
    {
      label: "add",
      renderHeader: () => (
        <div className="h-full flex pb-4 items-end">
          <MyButton
            isIcon
            variant="primary"
            color="primary"
            size="x-small"
            onClick={onAddMetrics}
          >
            <MyIcon
              name="plus"
              fill={getTwColor("neutral-700")}
              width={12}
              height={12}
            />
          </MyButton>
        </div>
      ),
      width: "48px",
    },
  ]).current;
  const columnShowed = useMemo(
    () => [...baseColumn, ...column],
    [baseColumn, column]
  );
  const { dataFiltered, onChangeFilter } = useFilterCompareTable(
    columnShowed,
    data
  );

  const renderRow = useCallback(
    (item: T, index: number) => (
      <Row key={index} item={item}>
        {columnShowed.map(({ renderCell, label }) => (
          <Cell key={`row-${index}-${label}`}>
            {renderCell?.(item) ?? null}
          </Cell>
        ))}
      </Row>
    ),
    [columnShowed]
  );

  const themes = useTheme({
    BaseCell: `
      background-color: #24242E;
      padding:6px 16px;
      border-bottom: 1px solid ${getTwColor("neutral-700")}; 
      &:nth-of-type(1) {left: 0px; position: sticky; z-index:10}
      &:nth-of-type(2) {left: 272px; position: sticky; z-index:10; padding: 6px 12px}`,
    HeaderCell: `padding-top:12px;padding-bottom:12px`,
    Table: `
    --data-table-library_grid-template-columns: ${columnShowed
      .map(
        ({ width, minWidth }) => width || `minmax(${minWidth || "176px"}, 1fr)`
      )
      .join(" ")} !important;
    `,
  });

  return (
    <Table
      data={{ nodes: dataFiltered }}
      theme={themes}
      layout={{ custom: true }}
    >
      {(tableList: T[]) => (
        <>
          <Header>
            <HeaderRow>
              {columnShowed.map(({ label, renderHeader, search }, index) => (
                <HeaderCell
                  key={`header-${label}`}
                  className="[&>div]:h-full [&>div]:place-items-center [&>div]:grid "
                >
                  {renderHeader?.({ label }) ?? (
                    <div>
                      <MyText variant="paragraph-sm" color="text-neutral-500">
                        {label}
                      </MyText>
                      {!!search && (
                        <MyTextInput
                          className="mt-3"
                          placeholder={search.placeholder}
                          icon={search.startIcon}
                          onChange={(e) =>
                            onChangeFilter(e.target.value, index)
                          }
                        />
                      )}
                    </div>
                  )}
                </HeaderCell>
              ))}
            </HeaderRow>
          </Header>
          <Body>{tableList.map(renderRow)}</Body>
        </>
      )}
    </Table>
  );
}

export default CompareTable;
