import { useCallback, useMemo, useRef, useState } from "react";
import {
  Dummy,
  MetricModalHandler,
  Table,
  randomAmount,
  randomPercentage,
  randomX,
  tableEfficiency,
  tableMarketView,
  tableRisk,
} from "../config";
import { StockType } from "@infra/services/stock/type";

export function useTableCompare(compares: StockType.StockList.IndexItem[]) {
  const metricModalRef = useRef<MetricModalHandler>(null);
  const [tables, setTables] = useState([
    tableMarketView,
    tableRisk,
    tableEfficiency,
  ]);
  const [activeTabIndex, setActiveTabIndex] = useState<number>(0);

  const selectedView = useMemo(() => {
    return tables[activeTabIndex];
  }, [activeTabIndex, tables]);

  const onAddView = useCallback(
    (title: string) => {
      setTables((prev) => [...prev, { title, column: [] }]);
      setActiveTabIndex(tables.length);
      metricModalRef.current?.show();
    },
    [tables.length]
  );

  //TODO: MAY REMOVE THIS LATER
  const onSaveMetrics = useCallback(
    (view: Table<Dummy>) => {
      setTables((prev) => {
        const newTables = [...prev];
        newTables[activeTabIndex] = { title: view.title, column: view.column };
        return newTables;
      });
    },
    [activeTabIndex]
  );

  const data = compares
    .filter((item) => item.logo_url !== "-")
    .map<Dummy>(({ code, name, id }) => ({
      id,
      code,
      name,
      price: randomAmount(),
      fair: randomAmount(),
      pricePercentage: randomPercentage(),
      fairPercentage: randomPercentage(),
      beta5Year: randomX(),
      cashPerTotalCap: randomX(),
      currentRatio: randomX(),
      debtPerCap: randomX(),
      zScore: randomX(),
      grossProfit: randomX(),
      operMargin: randomX(),
      roCommonEquity: randomX(),
      taxMargin: randomX(),
      roAsset: randomX(),
      roInvestedCap: randomX(),
    }));

  return {
    tables,
    data,
    setActiveTabIndex,
    selectedView,
    metricModalRef,
    onSaveMetrics,
    onAddView,
  };
}
