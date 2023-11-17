import * as React from "react";

import {
  Table,
  Header,
  HeaderRow,
  Body,
  Row,
  HeaderCell,
  Cell,
} from "@table-library/react-table-library/table";
import { useTheme } from "@table-library/react-table-library/theme";

const list = [
  {
    id: "1",
    name: "VSCode",
    deadline: new Date(2020, 1, 17),
    type: "SETUP",
    isComplete: true,
  },
  {
    id: "2",
    name: "JavaScript",
    deadline: new Date(2020, 2, 28),
    type: "LEARN",
    isComplete: true,
  },
  {
    id: "3",
    name: "React",
    deadline: new Date(2020, 3, 8),
    type: "LEARN",
    isComplete: false,
  },
];

const TableExample = () => {
  const data = { nodes: list };
  const theme = useTheme({
    Table: `
        --data-table-library_grid-template-columns:  250px 150px 25% 25% 50%;
      `,
    BaseCell: `
        &:nth-of-type(1) {
          left: 0px;
        }

        &:nth-of-type(2) {
          left: 250px;
        }
      `,
  });

  return (
    <div
      style={{
        height: "100px",
      }}
    >
      <Table
        data={data}
        theme={theme}
        layout={{ custom: true, horizontalScroll: true, fixedHeader: true }}
      >
        {(tableList: any) => (
          <>
            <Header>
              <HeaderRow className="!bg-blue-200 sm:hover:!tw-font-bold">
                <HeaderCell pinLeft>Task</HeaderCell>
                <HeaderCell pinLeft>Deadline</HeaderCell>
                <HeaderCell>Type</HeaderCell>
                <HeaderCell>Complete</HeaderCell>
                <HeaderCell>Tasks</HeaderCell>
              </HeaderRow>
            </Header>

            <Body>
              {tableList.map((item: any) => (
                <Row key={item?.id} item={item}>
                  <Cell pinLeft>{item?.name}</Cell>
                  <Cell pinLeft>
                    {item?.deadline.toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "2-digit",
                      day: "2-digit",
                    })}
                  </Cell>
                  <Cell>{item?.type}</Cell>
                  <Cell>{item?.isComplete?.toString()}</Cell>
                  <Cell>{item?.nodes?.length}</Cell>
                </Row>
              ))}
            </Body>
          </>
        )}
      </Table>
    </div>
  );
};

export default TableExample;
