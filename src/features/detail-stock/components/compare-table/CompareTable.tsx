import { MyText, MyTextInput } from "@components/atoms";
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
import { useCallback } from "react";
import { Dummy, column, data } from "./config";
import useFilterCompareTable from "./useFilter";

const CompareTable = () => {
  const { dataFiltered, onChangeFilter } = useFilterCompareTable(column, data);

  const renderRow = useCallback(
    (item: Dummy, index: number) => (
      <Row key={index} item={item}>
        {column.map(({ renderCell, label }) => (
          <Cell key={`row-${index}-${label}`}>
            {renderCell?.(item) ?? null}
          </Cell>
        ))}
      </Row>
    ),
    []
  );

  const themes = useTheme({
    BaseCell: `background-color:transparent;padding:6px 16px;border-bottom: 1px solid ${getTwColor(
      "neutral-700"
    )};`,
    HeaderCell: `padding-top:12px;padding-bottom:12px`,
    Table: `
    --data-table-library_grid-template-columns: ${column
      .map(({ width, minWidth }) =>
        width ? `${width}px` : `minmax(${minWidth || "244px"}, 1fr)`
      )
      .join(" ")} !important;
    `,
  });

  return (
    <Table data={{ nodes: dataFiltered }} theme={themes}>
      {(tableList: Dummy[]) => (
        <>
          <Header>
            <HeaderRow>
              {column.map(({ label, renderHeader, search }, index) => (
                <HeaderCell key={`header-${label}`}>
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
};

export default CompareTable;
