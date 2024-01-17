import { MyTabs } from "@components/molecules";
import { MyTableColumn } from "@components/molecules/table";
import FinancialCompareChart from "@features/detail-stock/components/financial-compare-chart";
import FinancialSearchRow from "@features/detail-stock/components/financial-search-row";
import FinancialTable from "@features/detail-stock/components/financial-table";
import FinancialSelect from "@features/detail-stock/components/select";
import { stockService } from "@infra/services";
import { StockType } from "@infra/services/stock/type";
import { Typograhpy } from "@utils/contants";
import { shortMonth } from "@utils/dateFormat";
import { useRouter } from "next/router";
import { memo, useCallback, useMemo, useState } from "react";
import { toast } from "react-toastify";
import {
  FinancialAssetTableRow,
  Periode,
  TableName,
  chartFinancialFilterColor,
  currencyOptions,
  financialRowSearchSuggestion,
  getAllRow,
  periodeOptions,
  timeFrameOptions,
} from "./config";

const FinancialSection = () => {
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
        const cellValue = selector(item);
        return (
          <span
            className={`${Typograhpy[item.variant || "paragraph-md"]} ${
              item.isCanSelect ? "can-select" : ""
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

  const rowsTable = useMemo(() => (data ? getAllRow(data) : null), [data]);

  const {
    state: selected,
    chartData,
    onSelect,
  } = useFilterFinancial(rowsTable);

  const withTab = useCallback(
    (tableName: TableName, selected: Record<string, string>) => {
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
          <FinancialTable
            data={rowsTable?.[tableName] ?? []}
            columns={columns}
            onSelect={onSelect}
            selected={selected}
            tableName={tableName}
          />
        </>
      );
    },
    [columns, onSelect, period, rowsTable, timeframe]
  );

  return (
    <div className="border border-neutral-600 rounded-lg flex flex-col gap-4 pb-4 mb-40">
      <div className="mx-4 grid gap-6">
        <FinancialCompareChart
          colors={chartFinancialFilterColor}
          rows={chartData}
          onDismiss={() => {}}
        />
        <FinancialSearchRow
          suggestion={financialRowSearchSuggestion}
          onSelectSuggestion={(item) => onSelect(item.id, item.table)}
          maxSuggestion={10}
        />
      </div>
      <MyTabs
        data={[
          {
            title: "Income Statement",
            children: withTab("income", selected.income),
          },
          {
            title: "Balance Sheet",
            children: withTab("balance", selected.balance),
          },
          {
            title: "Cash Flow Statement",
            children: withTab("cashflow", selected.cashflow),
          },
          {
            title: "Financial Ratios",
            children: withTab("ratio", selected.ratio),
          },
        ]}
      />
    </div>
  );
};

function useFilterFinancial(
  rowTable: Record<TableName, FinancialAssetTableRow[]> | null
) {
  const MAX = 10;
  const [state, setState] = useState<Record<TableName, Record<string, string>>>(
    {
      balance: {},
      cashflow: {},
      income: {},
      ratio: {},
    }
  );

  const onSelect = useCallback(
    (id: string, tableName: TableName) => {
      if (id.includes("null-")) {
        return;
      }
      const allData = Object.values(state)
        .map((item) => Object.keys(item))
        .flat();
      if (allData.length >= MAX && !Object.keys(allData).includes(id)) {
        toast.error("Max. 10 Row");
        return;
      }

      setState((prev) => {
        if (Object.keys(prev[tableName]).includes(id)) {
          delete prev[tableName][id];
          return { ...prev };
        }
        return {
          ...prev,
          [tableName]: {
            ...prev[tableName],
            [id]: chartFinancialFilterColor[allData.length],
          },
        };
      });
    },
    [state]
  );

  const chartData = useMemo(
    () =>
      rowTable
        ? Object.entries(state).reduce<FinancialAssetTableRow[]>(
            (acc, [tableName, value]) => [
              ...acc,
              ...(Object.keys(value).map((id) =>
                rowTable[tableName as TableName].find((item) => item.id === id)
              ) as FinancialAssetTableRow[]),
            ],
            []
          )
        : [],
    [rowTable, state]
  );

  return { state, chartData, onSelect };
}

export default memo(FinancialSection);
