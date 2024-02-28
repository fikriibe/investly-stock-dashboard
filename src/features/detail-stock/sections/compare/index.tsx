import { MySearchInput, MyTabs } from "@components/molecules";
import EmitenTags from "@features/detail-stock/components/emiten-tags";
import React, { FC, useCallback, useMemo, useRef, useState } from "react";
import { chartColor, getColorForValue, getTwColor } from "@utils/color";
import useCompare from "@features/detail-stock/hooks/useCompare";
import { MyButton, MyIcon, MyText } from "@components/atoms";
import ComparePriceChart from "@features/detail-stock/components/compare-price-chart";
import { useRouter } from "next/router";
import useCompareStockSearch from "@features/detail-stock/hooks/useCompareStockSearch";
import { ListGroup } from "flowbite-react";
import { StockType } from "@infra/services/stock/type";
import Image from "next/image";
import CompareTable from "@features/detail-stock/components/compare-table";
import { formatNumber, formatSymbolPercentage } from "@utils/string";
import { Column } from "@features/detail-stock/components/compare-table";
import { MetricsModal } from "@features/detail-stock/components";
import CompareAddViewModal, {
  CompareAddViewModalHandler,
} from "@features/detail-stock/components/compare-add-view-modal";
import { MetricModalHandler } from "@features/detail-stock/components/metrics-modal/MetricsModal";
import { toast } from "react-toastify";

//#region dummy
export type Dummy = {
  id: string;
  code: string;
  name: string;
  price: number;
  pricePercentage: number;
  fair: number;
  fairPercentage: number;
  beta5Year: number;
  cashPerTotalCap: number;
  debtPerCap: number;
  currentRatio: number;
  zScore: number;
  grossProfit: number;
  operMargin: number;
  taxMargin: number;
  roCommonEquity: number;
  roAsset: number;
  roInvestedCap: number;
};

type Table<T> = {
  title: string;
  column: Column<T>[];
};

function randomPercentage() {
  return Math.random() * 200 - 100;
}

function randomAmount() {
  return Math.random() * 10000;
}

function randomX() {
  return Math.random() * 5;
}

function filterByNum<T extends Object>(key: keyof T) {
  return (q: string, data: T) => {
    const filter = q.match(/(<|>)\s*(\d+)/);
    if (!filter) {
      return true;
    }
    if (filter[1] === ">") {
      return +data[key] > +filter[2];
    }
    return +data[key] < +filter[2];
  };
}

function generateMeterFair(value: number) {
  if ((value + 100) / 2 > 50) {
    return "fair";
  }
  return "unfair";
}

const tableMarketView: Table<Dummy> = {
  title: "Market View",
  column: [
    {
      label: "Price",
      renderCell: ({ price, pricePercentage }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">Rp {formatNumber(price)}</MyText>
          <MyText
            variant="paragraph-sm"
            color={getColorForValue(pricePercentage)}
          >
            {formatSymbolPercentage(pricePercentage)}
          </MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("price"),
      },
      minWidth: "224px",
    },
    {
      label: "Fair Value",
      renderCell: ({ fair, fairPercentage }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">Rp {formatNumber(fair)}</MyText>
          <MyText
            variant="paragraph-sm"
            color={getColorForValue(fairPercentage)}
          >
            {formatSymbolPercentage(fairPercentage)}
          </MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("fair"),
      },
      minWidth: "224px",
    },
    {
      label: "Fair Value Label",
      renderCell: ({ fairPercentage }) => (
        <div className="relative">
          <MyText variant="paragraph-sm" textClass="capitalize">
            {generateMeterFair(fairPercentage)}
          </MyText>
          <div
            className="text-white text-[10px]"
            style={{ marginLeft: `${(fairPercentage + 100) / 2}%` }}
          >
            ▼
          </div>
          <div className="bg-gradient-to-r from-[#F8A9C3] via-[#FFE398] to-[#8DE4C7] h-2 w-full rounded-md" />
        </div>
      ),
      search: {
        placeholder: "abc",
        onFilter: (q, { fairPercentage }) =>
          generateMeterFair(fairPercentage).includes(q.toLocaleLowerCase()),
      },
      minWidth: "224px",
    },
    {
      label: "Fair Value (Analysis Target)",
      renderCell: ({ fair, fairPercentage }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">Rp {formatNumber(fair)}</MyText>
          <MyText
            variant="paragraph-sm"
            color={getColorForValue(fairPercentage)}
          >
            {formatSymbolPercentage(fairPercentage)}
          </MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("fairPercentage"),
      },
      minWidth: "224px",
    },
  ],
};

const tableRisk: Table<Dummy> = {
  title: "Risk",
  column: [
    {
      label: "Beta (5 Year)",
      renderCell: ({ beta5Year }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(beta5Year)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("beta5Year"),
      },
    },
    {
      label: "Cash /  Total Cap",
      renderCell: ({ cashPerTotalCap }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">
            {formatNumber(cashPerTotalCap)}%
          </MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("cashPerTotalCap"),
      },
    },
    {
      label: "Total Debt / Total Cap",
      renderCell: ({ debtPerCap }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(debtPerCap)}%</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("debtPerCap"),
      },
    },
    {
      label: "Current Ratio",
      renderCell: ({ currentRatio }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(currentRatio)}x</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("currentRatio"),
      },
    },
    {
      label: "Altman Z-Score",
      renderCell: ({ zScore }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(zScore)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("zScore"),
      },
    },
  ],
};

const tableEfficiency: Table<Dummy> = {
  title: "Efficiency",
  column: [
    {
      label: "Gross Profit",
      renderCell: ({ grossProfit }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(grossProfit)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("grossProfit"),
      },
    },
    {
      label: "Oper. Inc. Margin",
      renderCell: ({ operMargin }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(operMargin)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("operMargin"),
      },
    },
    {
      label: "Pre-tax Inc. Margin",
      renderCell: ({ taxMargin }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(taxMargin)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("taxMargin"),
      },
    },
    {
      label: "RO Common Equity",
      renderCell: ({ roCommonEquity }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(roCommonEquity)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("roCommonEquity"),
      },
    },
    {
      label: "RO Assets",
      renderCell: ({ roAsset }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(roAsset)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("roAsset"),
      },
    },
    {
      label: "RO Invested Cap.",
      renderCell: ({ roInvestedCap }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(roInvestedCap)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("roInvestedCap"),
      },
    },
  ],
};

function useTableCompare(compares: StockType.StockList.IndexItem[]) {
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
//#endregion

const CompareSection = () => {
  const { query } = useRouter();
  const code = query.code as string;
  const addViewRef = useRef<CompareAddViewModalHandler>(null);

  const {
    emiten,
    priceCompare,
    timeFilter,
    onClickEmitenTags,
    onChangeTimeFilter,
    setEmiten,
    onSaveComparison,
  } = useCompare({
    code,
  });
  const {
    onSearch,
    resetSearch,
    searchRef,
    containerRef,
    showSearch,
    suggestion,
    loading,
    showReset,
    onFocusSearch,
    setShowSearch,
  } = useCompareStockSearch(emiten.map(({ code }) => code));
  const {
    tables,
    data,
    setActiveTabIndex,
    selectedView,
    metricModalRef,
    onAddView,
    onSaveMetrics,
  } = useTableCompare(emiten);

  const onClickEmiten = useCallback(
    (emiten: StockType.StockList.IndexItem) => {
      setEmiten((prev) => {
        if (prev.length >= 10) {
          toast.error("Asset Max. 10");
          return prev;
        }
        if (prev.find((item) => item.code == emiten.code)) {
          return prev;
        }
        const saved = [...prev, emiten];
        onSaveComparison(saved);
        return saved;
      });
      setShowSearch(false);
    },
    [onSaveComparison, setEmiten, setShowSearch]
  );

  const renderSuggestion = useMemo(() => {
    function renderSearchLoading(_: string, index: number) {
      return (
        <div className="animate-pulse flex gap-2 py-2 px-4 w-full" key={index}>
          <div className="rounded-full bg-neutral-500 w-6 h-6" />
          <div className="h-5 w-10 bg-neutral-500" />
          <div className="h-5 w-full max-w-[300px]  bg-neutral-500" />
        </div>
      );
    }
    if (loading) {
      return Array(10).fill("").map(renderSearchLoading);
    }
    if (!suggestion.length) {
      return (
        <MyText
          variant="paragraph-md"
          textClass="text-center py-5"
          color="text-neutral-300"
        >
          Data tidak ditemukan
        </MyText>
      );
    }

    function render(props: StockType.StockList.IndexItem) {
      return (
        <ListGroup.Item key={props?.id} onClick={() => onClickEmiten(props)}>
          <div className="rounded-full w-6 h-6 overflow-hidden">
            {props.logo_url !== "-" && (
              <Image src={props.logo_url} alt="" width={24} height={24} />
            )}
          </div>
          <MyText
            variant="paragraph-md"
            color="text-primary-300"
            textClass="mx-2 uppercase"
          >
            {props?.code}
          </MyText>
          <MyText variant="paragraph-md">{props?.name}</MyText>
        </ListGroup.Item>
      );
    }
    return suggestion.map(render);
  }, [loading, onClickEmiten, suggestion]);

  return (
    <div>
      <div className="w-[400px] relative" ref={containerRef}>
        <MySearchInput
          ref={searchRef}
          size="small"
          placeholder="Search emiten"
          onChange={onSearch}
          showReset={showReset}
          handleReset={resetSearch}
          onFocus={onFocusSearch}
        />
        <div className="absolute top-[100%] w-full">
          {showSearch && <ListGroup>{renderSuggestion}</ListGroup>}
        </div>
      </div>

      <div
        id="selected-emiten-list"
        className="flex flex-row gap-2 mt-3 mb-6 flex-wrap"
      >
        {emiten.map(({ id, code, name }, idx) => (
          <EmitenTags
            key={id}
            code={code}
            name={name}
            color={chartColor[idx]}
            onClick={onClickEmitenTags}
          />
        ))}
      </div>
      <div className="border border-neutral-600 rounded-[12px] h-fit">
        <div className="p-4">
          <MyText variant="heading-md">Price Performance History</MyText>
        </div>
        <ComparePriceChart
          data={priceCompare}
          timeFrame={timeFilter}
          onPressFilter={onChangeTimeFilter}
        />
      </div>
      <div className="border border-neutral-600 rounded-[12px] mt-6">
        <div className="border-b border-neutral-600 flex items-center gap-2 p-4">
          <MyText textClass="mr-auto" variant="heading-md">
            Summary Table
          </MyText>
          <MyButton
            size="small"
            variant="teriary"
            onClick={() => addViewRef.current?.show()}
          >
            <MyIcon
              name="plus"
              width={12}
              height={12}
              fill={getTwColor("primary-300")}
            />
            Add View
          </MyButton>
          <MyButton size="small" variant="secondary">
            Export
            <MyIcon
              name="chevron-down"
              width={12}
              height={12}
              fill={getTwColor("primary-300")}
            />
          </MyButton>
        </div>
        <MyTabs
          className='[&_[role="tabpanel"]]:py-0 [&_[role="tabpanel"]]:mt-[-6px]'
          data={tables.map(({ column, title }) => ({
            title,
            children: (
              <CompareTable
                column={column}
                data={data}
                onAddMetrics={() => metricModalRef?.current?.show()}
              />
            ),
          }))}
          onActiveTabChange={setActiveTabIndex}
        />
      </div>
      <MetricsModal
        ref={metricModalRef}
        views={selectedView}
        onSaveLocalMetrics={onSaveMetrics}
      />
      <CompareAddViewModal ref={addViewRef} onAddView={onAddView} />
    </div>
  );
};

export default CompareSection;
