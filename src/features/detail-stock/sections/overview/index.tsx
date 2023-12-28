import {
  AnalysisRating,
  CompetitorsSection,
  ExecutiveSection,
  HistoryFinance,
  StockOverview,
  StockPriceChart,
} from "@features/detail-stock/components";
import React from "react";

const OverviewSection = () => {
  return (
    <div>
      <div className="flex flex-row justify-between gap-4">
        <StockOverview />
        <AnalysisRating data={[]} />
      </div>
      <CompetitorsSection />
      <div className="grid grid-cols-2 gap-6 w-full">
        <div className="w-full">
          <HistoryFinance />
        </div>
        <div className="w-full gap-6 flex-col flex">
          <StockPriceChart />
          <ExecutiveSection />
        </div>
      </div>
    </div>
  );
};

export default OverviewSection;
