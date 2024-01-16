import { MyTabs } from "@components/molecules";
import MyTable, { MyTableColumn } from "@components/molecules/table";
import { memo, useCallback, useMemo, useState } from "react";
import { StockType } from "@infra/services/stock/type";
import { shortMonth } from "@utils/dateFormat";
import {
  FinancialAssetTableRow,
  Periode,
  getAllRow,
  periodeOptions,
  timeFrameOptions,
  currencyOptions,
} from "./config";
import FinancialSelect from "@features/detail-stock/components/select";
import { stockService } from "@infra/services";
import { useRouter } from "next/router";
import {
  SelectTypes,
  useRowSelect,
} from "@table-library/react-table-library/select";
import { Typograhpy } from "@utils/contants";
import colors from "@styles/colors";

const FinancialSection = () => {
  const KEY_ROW_HAVE_DATA = "row-have-data";
  const { query } = useRouter();
  const [period, setPeriod] = useState<Periode>("quarter");
  const [timeframe, setTimeFrame] =
    useState<StockType.FinancialAsset.TimeFrame>("3Y");
  const { data: response } = stockService.financialAsset.query(
    {
      code: String(query.code).toUpperCase(),
      period,
      timeframe,
      // limit: Number(limit),
      // sort: "desc",
    },
    { enabled: !!query.code }
  );

  const data = useMemo(() => response?.data ?? [], [response?.data]);

  const formatter = (val: number): string => String(val);

  const columns = useMemo<MyTableColumn[]>(() => {
    function createCell<T extends FinancialAssetTableRow>(
      selector: (item: T) => string | number | undefined
    ) {
      return function renderCell(item: T) {
        const isRowHaveData = false;
        const cellValue = selector(item);
        return (
          <span
            className={`${Typograhpy[item.variant || "paragraph-md"]} ${
              isRowHaveData ? KEY_ROW_HAVE_DATA : ""
            } dark:text-white`}
          >
            {typeof cellValue === "number"
              ? item.formatter?.(cellValue) ?? formatter(cellValue)
              : cellValue}
          </span>
        );
      };
    }

    return [
      {
        label: "Period",
        renderCell: createCell((item) => item?.period ?? ""),
        pinLeft: true,
      },
      ...data.map<MyTableColumn>(({ date, period }) => {
        return {
          label: `${shortMonth(date)}|${period}`,
          renderCell: createCell((item) => item.data?.[date]),
          align: "right",
        };
      }),
    ];
  }, [data]);

  const select = useRowSelect(
    { nodes: data },
    { onChange: (action, state) => console.log(action, state) },
    { rowSelect: SelectTypes.MultiSelect }
  );

  const withTab = useCallback(
    (table: React.ReactElement) => {
      return (
        <>
          <div
            className="flex gap-2 items-center px-4 border-b border-neutral-700 pb-4"
            key="filter-tab"
          >
            <FinancialSelect
              options={periodeOptions}
              value={period}
              onChange={setPeriod}
            />
            <FinancialSelect
              options={timeFrameOptions}
              value={timeframe}
              onChange={setTimeFrame}
            />
            <FinancialSelect options={currencyOptions} />
          </div>
          {table}
        </>
      );
    },
    [period, timeframe]
  );

  const rowsTable = useMemo<{ [x: string]: FinancialAssetTableRow[] }>(
    () => (data ? getAllRow(data) : {}),
    [data]
  );

  return (
    <div className="border border-neutral-600 rounded-lg flex flex-col gap-4 pb-4 mb-40">
      <MyTabs
        data={[
          {
            title: "Income Statement",
            children: withTab(
              <MyTable
                data={rowsTable.income ?? []}
                columns={columns}
                select={select}
                theme={{
                  BaseRow: `
                &.row-select-selected {
                  color: white
                }
                &:hover>td:has(.${KEY_ROW_HAVE_DATA}) {
                  background-color: ${colors.neutral[700]}
                }
                &.row-select-clickable:not(:has(.${KEY_ROW_HAVE_DATA})) {
                  cursor: auto
                }
                &.row-select-selected>td:first-child::after {
                  content: '';
                  position: absolute;
                  left: 0;
                  top:0;
                  height:100%;
                  width: 4px;
                  background-color:#278EB0;
                }
                `,
                }}
              />
            ),
          },
          {
            title: "Balance Sheet",
            children: withTab(
              <MyTable data={rowsTable.balance ?? []} columns={columns} />
            ),
          },
          {
            title: "Cash Flow",
            children: withTab(
              <MyTable data={rowsTable.cashflow ?? []} columns={columns} />
            ),
          },
          {
            title: "Ratios",
            children: withTab(
              <MyTable data={rowsTable.ratio ?? []} columns={columns} />
            ),
          },
        ]}
      />
    </div>
  );
};

export default memo(FinancialSection);
