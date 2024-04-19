import { MyFilter } from "@components/atoms";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import AssetBySector from "@features/discover/components/asset-by-sector";
import FixedIncomePerformanceChart from "@features/discover/components/fixed-income-performance-chart";
import TopGainerLoser from "@features/dashboard/components/TopGainerLoser/TopGainerLoser";
import TopHoldings from "@features/discover/components/top-holdings";
import { MyStockCompare } from "@components/organisms";

const AssetPerformance = dynamic(
  () => import("@features/discover/components/asset-performance")
);

type ContentOption = "equity" | "fixed-income";

const DiscoverAssetClass = () => {
  const [selected, setSelected] = useState<ContentOption>("equity");

  const content =
    selected === "equity" ? <EquityContent /> : <FixedIncomeContent />;

  return (
    <div>
      <div className="flex flex-row gap-2">
        <MyFilter
          active={selected === "equity"}
          onClick={() => setSelected("equity")}
        >
          Equity
        </MyFilter>
        <MyFilter
          active={selected === "fixed-income"}
          onClick={() => setSelected("fixed-income")}
        >
          Fixed Income
        </MyFilter>
      </div>
      <div className="my-6">
        <AssetPerformance />
      </div>
      {content}
    </div>
  );
};

//#region CHILD COMPONENT
const EquityContent = () => {
  const dummyGainers = [
    "AAPL",
    "MSFT",
    "TSLA",
    "BCBA",
    "BBNI",
    "NSDA",
    "ADAA",
    "ADAS",
  ];
  return (
    <div className="gap-2 w-full [&>div]:flex-1">
      <div className="grid grid-cols-2 gap-6 mb-6">
        <TopHoldings />
        <TopGainerLoser
          data={dummyGainers.map((item) => ({
            name: item,
            change_percentage: 20,
            change: 0.41,
            code: item,
          }))}
          isLoading={false}
        />
      </div>
      <MyStockCompare stockCode="BBCA" title="Fundamental Ratio" />
      <div className="w-1/2 mt-6">
        <AssetBySector />
      </div>
      <div />
    </div>
  );
};
const FixedIncomeContent = () => {
  const categories = [
    "2014",
    "2015",
    "2016",
    "2017",
    "2018",
    "2019",
    "2020",
    "2021",
    "2022",
    "2023",
    "2024",
  ];
  const data = [20, 30, 40, 20, 51, 20, 51, 29, 20, 41, 60];
  return (
    <div className="grid grid-cols-2 gap-6">
      <FixedIncomePerformanceChart
        value={100}
        percentage={24}
        series={{
          name: "Twelve Trailing Months",
          data,
          categories,
        }}
      />
      <FixedIncomePerformanceChart
        value={100}
        percentage={24}
        series={{
          name: "Coupon",
          data,
          categories,
        }}
      />
      <FixedIncomePerformanceChart
        value={100}
        percentage={24}
        series={{
          name: "Duration",
          data,
          categories,
        }}
      />
      <FixedIncomePerformanceChart
        value={100}
        percentage={24}
        series={{
          name: "Yield To Maturity",
          data,
          categories,
        }}
      />
    </div>
  );
};
//#endregion

export default DiscoverAssetClass;
