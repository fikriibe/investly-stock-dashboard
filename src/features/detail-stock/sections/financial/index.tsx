import { MyTabs } from "@components/molecules";
import { MyTableColumn } from "@components/molecules/table";
import FinancialCompareChart from "@features/detail-stock/components/financial-compare-chart";
import FinancialSearchRow from "@features/detail-stock/components/financial-search-row";
import FinancialTable from "@features/detail-stock/components/financial-table";
import useFinanceFilter from "@features/detail-stock/hooks/useFinanceFilter";
import { stockService } from "@infra/services";
import { Typograhpy } from "@utils/contants";
import { shortMonth } from "@utils/dateFormat";
import { monetaryUnitFormat } from "@utils/string";
import { useRouter } from "next/router";
import { memo, useCallback, useMemo, useState } from "react";
import {
  FinancialAssetTableRow,
  TableName,
  financialRowSearchSuggestion,
  getAllRow,
} from "./config";
import useStockFinanceCompare, {
  UseStockFinanceComparePayload,
} from "./useCompare";
import FinancialCaptureResult from "@features/detail-stock/components/financial-capture-result";
import { ExportButton } from "@features/detail-stock/components/export-button";
import { MyFilter } from "@components/atoms";

const FinancialSection = () => {
  const { query } = useRouter();
  const [showCapture, setShowCapture] = useState(false);
  const { state: filter, withTab } = useFinanceFilter();
  const { data: response } = stockService.financialAsset.query(
    {
      code: String(query.code).toUpperCase(),
      period: filter.period,
      timeframe: filter.timeframe,
      currency: filter.currency,
      // limit: Number(limit),
      // sort: "desc",
    },
    { enabled: !!query.code }
  );

  const data = useMemo(() => response?.data ?? [], [response?.data]);

  const formatter = useCallback(
    (val: number): string =>
      monetaryUnitFormat(
        val,
        filter.monetaryUnit,
        filter.currency === "IDR" ? "Rp" : "$",
        false
      ),
    [filter.currency, filter.monetaryUnit]
  );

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
  }, [data, formatter]);

  const rowsTable = useMemo(() => (data ? getAllRow(data) : null), [data]);

  const { onSelect, idByTable, compareData } =
    useStockFinanceCompare(rowsTable);

  const renderTable = (tableName: TableName) => (
    <FinancialTable
      data={rowsTable?.[tableName] ?? []}
      columns={columns}
      onSelect={(props) => onSelect(props as UseStockFinanceComparePayload)}
      selected={idByTable?.[tableName] ?? []}
      tableName={tableName}
    />
  );

  return (
    <div className="border border-neutral-600 rounded-lg flex flex-col gap-4 pb-4 mb-40">
      <div className="mx-4 grid gap-6 mt-8">
        <FinancialCompareChart
          rows={compareData}
          onDismiss={({ id }) => onSelect({ action: "REMOVE_BY_ID", id })}
        />
        <div className="flex items-center justify-between">
          <FinancialSearchRow
            suggestion={financialRowSearchSuggestion}
            onSelectSuggestion={({ id, table }) =>
              onSelect({ action: "ADD_BY_ID", id, tableName: table })
            }
            maxSuggestion={10}
          />
          <div className="flex-row flex gap-2">
            <MyFilter leftIcon="camera">Capture</MyFilter>
            <ExportButton data={[]} />
          </div>
        </div>
      </div>
      {showCapture && (
        <FinancialCaptureResult
          rows={compareData}
          onClose={() => setShowCapture(false)}
        />
      )}

      <MyTabs
        data={[
          {
            title: "Income Statement",
            children: withTab(renderTable("income")),
          },
          {
            title: "Balance Sheet",
            children: withTab(renderTable("balance")),
          },
          {
            title: "Cash Flow Statement",
            children: withTab(renderTable("cashflow")),
          },
          {
            title: "Financial Ratios",
            children: withTab(renderTable("ratio")),
          },
        ]}
      />
    </div>
  );
};

export default memo(FinancialSection);
