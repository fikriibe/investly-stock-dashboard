import React from "react";
import {
  CompetitorsSection,
  StockOverview,
  StockPriceChart,
  AnalysisRating,
  HistoryFinance,
  ExecutiveSection,
} from "./components";

const OverviewSection = () => {
  return (
    <div>
      <div className="flex flex-row justify-between gap-4">
        <StockOverview />
        <AnalysisRating />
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
