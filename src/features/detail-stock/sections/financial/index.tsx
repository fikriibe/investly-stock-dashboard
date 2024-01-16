import { MyTabs } from "@components/molecules";
import MyTable, { MyTableColumn } from "@components/molecules/table";
import FinancialCompareChart from "@features/detail-stock/components/financial-compare-chart";
import FinancialSearchRow from "@features/detail-stock/components/financial-search-row";
import FinancialSelect from "@features/detail-stock/components/select";
import { stockService } from "@infra/services";
import { StockType } from "@infra/services/stock/type";
import colors from "@styles/colors";
import {
  SelectTypes,
  useRowSelect,
} from "@table-library/react-table-library/select";
import { Typograhpy } from "@utils/contants";
import { shortMonth } from "@utils/dateFormat";
import { useRouter } from "next/router";
import { memo, useCallback, useMemo, useState } from "react";
import { toast } from "react-toastify";
import {
  FinancialAssetTableRow,
  Periode,
  chartFinancialFilterColor,
  currencyOptions,
  financialRowSearchSuggestion,
  getAllRow,
  periodeOptions,
  timeFrameOptions,
} from "./config";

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
        const cellValue = selector(item);
        return (
          <span
            className={`${Typograhpy[item.variant || "paragraph-md"]} ${
              item.isCanSelect ? KEY_ROW_HAVE_DATA : ""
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

  const { ids, onSelect } = useFilterFinancial();

  const select = useRowSelect(
    { nodes: data },
    { onChange: ({ payload }) => onSelect(payload.id) },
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

  const rowsTable = useMemo(() => (data ? getAllRow(data) : null), [data]);

  return (
    <div className="border border-neutral-600 rounded-lg flex flex-col gap-4 pb-4 mb-40">
      <div className="mx-4">
        <FinancialCompareChart
          data={data}
          colors={chartFinancialFilterColor}
          rows={rowsTable?.income.filter((_, index) => index < 2) ?? []}
        />
        <FinancialSearchRow
          suggestion={financialRowSearchSuggestion}
          onSelectSuggestion={(item) => onSelect(item.id)}
          maxSuggestion={10}
        />
      </div>
      <div className="flex gap-2 items-center px-4">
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
        <FinancialSelect options={[{ value: "idr", label: "IDR" }]} />
      </div>
      <MyTabs
        data={[
          {
            title: "Income Statement",
            children: withTab(
              <MyTable
                data={rowsTable?.income ?? []}
                columns={columns}
                select={{ ...select, state: { id: "", ids } }}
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
              <MyTable data={rowsTable?.balance ?? []} columns={columns} />
            ),
          },
          {
            title: "Cash Flow Statement",
            children: withTab(
              <MyTable data={rowsTable?.cashflow ?? []} columns={columns} />
            ),
          },
          {
            title: "Financial Ratios",
            children: withTab(
              <MyTable data={rowsTable?.ratio ?? []} columns={columns} />
            ),
          },
        ]}
      />
    </div>
  );
};

function useFilterFinancial() {
  const [ids, setIds] = useState<string[]>([]);

  const onSelect = useCallback((id: string) => {
    if (id.includes("null-")) {
      return;
    }
    setIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 10) {
        toast.error("Max. 10 Row");
        return prev;
      }
      return [...prev, id];
    });
  }, []);

  return { ids, onSelect };
}

export default memo(FinancialSection);
