import { MyFilter } from "@components/atoms";
import { MyTabs } from "@components/molecules";
import { MyTableColumn } from "@components/molecules/table";
import { ExportButton } from "@features/detail-stock/components/export-button";
import FinancialCaptureResult from "@features/detail-stock/components/financial-capture-result";
import FinancialCompareChart from "@features/detail-stock/components/financial-compare-chart";
import FinancialSearchRow from "@features/detail-stock/components/financial-search-row";
import FinancialTable from "@features/detail-stock/components/financial-table";
import useFinanceFilter from "@features/detail-stock/hooks/useFinanceFilter";
import { stockService } from "@infra/services";
import { StockType } from "@infra/services/stock/type";
import { Typograhpy } from "@utils/contants";
import { getMoment, shortMonth } from "@utils/dateFormat";
import { monetaryUnitFormat } from "@utils/string";
import { useRouter } from "next/router";
import { memo, useCallback, useMemo, useState } from "react";
import {
  EnumTab,
  FinancialAssetTableRow,
  TableName,
  financialRowSearchSuggestion,
  getAllRow,
  getExportData,
} from "./config";
import useStockFinanceCompare, {
  UseStockFinanceComparePayload,
} from "./useCompare";
import { withPremiumContent } from "@components/template/premium-content";

const FinancialSection = ({
  stock,
}: {
  stock: StockType.Price.Response["data"]["stock"] | undefined;
}) => {
  const { query } = useRouter();
  const [showCapture, setShowCapture] = useState(false);
  const [activeTab, setActiveTab] = useState<TableName>("income");
  const { state: filter, withTab } = useFinanceFilter();
  const { data: response } = stockService.financialV2.query(
    {
      code: String(query.code).toUpperCase(),
      period: filter.period,
      timeframe: filter.timeframe,
      currency: filter.currency,
    },
    { enabled: !!query.code }
  );

  const onChangeTab = useCallback((tab: number) => {
    setActiveTab(EnumTab[tab] as TableName);
  }, []);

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
            } ${item.textIndent ? "ml-5" : ""} dark:text-white`}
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
          label: `${shortMonth(date)}${
            filter.period === "quarter" ? "|" + period : ""
          }`,
          renderCell: createCell((item) => item.data?.[date]),
          align: "right",
        };
      }),
    ];
  }, [data, filter.period, formatter]);

  const rowsTable = useMemo(() => (data ? getAllRow(data) : null), [data]);

  const dataExport = useMemo(() => {
    return getExportData(columns, rowsTable?.[activeTab]);
  }, [columns, rowsTable, activeTab]);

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
      <div className="mx-4 grid gap-6 mt-4">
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
            {!!compareData.length && !!stock && (
              <>
                <MyFilter
                  leftIcon="undo"
                  onClick={() => onSelect({ action: "RESET" })}
                >
                  Reset
                </MyFilter>
                <MyFilter
                  leftIcon="camera"
                  onClick={() => setShowCapture(true)}
                >
                  Capture
                </MyFilter>
              </>
            )}

            <ExportButton
              data={dataExport}
              fileName={`${stock?.name.replace(
                /\s/g,
                ""
              )}_FinancialData_TableType_${getMoment().format("YYYYMMDD")}`}
            />
          </div>
        </div>
      </div>
      {!!stock && showCapture && (
        <FinancialCaptureResult
          stock={stock}
          rows={compareData}
          onClose={() => setShowCapture(false)}
        />
      )}
      <MyTabs
        onActiveTabChange={onChangeTab}
        data={[
          {
            title: "Income Statement",
            children: withTab(renderTable("income")),
          },
          {
            title: "Balance Sheet",
            children: withTab(renderTable("balance")),
          },
          // {
          //   title: "Cash Flow Statement",
          //   children: withTab(renderTable("cashflow")),
          // },
          // {
          //   title: "Financial Ratios",
          //   children: withTab(renderTable("ratio")),
          // },
        ]}
      />
    </div>
  );
};

export default memo(
  withPremiumContent(
    FinancialSection,
    false,
    "border border-neutral-700 py-10 rounded-md"
  )
);
