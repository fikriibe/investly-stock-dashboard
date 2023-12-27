import React from "react";
import {
  CompetitorsSection,
  StockOverview,
  StockPriceChart,
  AnalysisRating,
  HistoryFinance,
  ExecutiveSection,
} from "./components";

const dummyAnalysis = [
  {
    file_url:
      "https://www.cole13.com/wp-content/uploads/2023/05/Supplements-to-Vetus-Testamentum-132-Philippe-Hugo-and-Adrian-Schenker-Archaeology-of-the-Books-of-Samuel_-The-Entangling-of-the-Textual-and-Literary-History-BRILL-2009.pdf",
    target_price: 1200,
    action: "BUY",
    file_name: "Bahana Sekuritas",
  },
  {
    file_url:
      "https://www.cole13.com/wp-content/uploads/2023/05/Supplements-to-Vetus-Testamentum-132-Philippe-Hugo-and-Adrian-Schenker-Archaeology-of-the-Books-of-Samuel_-The-Entangling-of-the-Textual-and-Literary-History-BRILL-2009.pdf",
    target_price: 1000,
    action: "SELL",
    file_name: "Syaliendra Sekuritas",
  },
  {
    file_url:
      "https://www.cole13.com/wp-content/uploads/2023/05/Supplements-to-Vetus-Testamentum-132-Philippe-Hugo-and-Adrian-Schenker-Archaeology-of-the-Books-of-Samuel_-The-Entangling-of-the-Textual-and-Literary-History-BRILL-2009.pdf",
    target_price: 1400,
    action: "BUY",
    file_name: "Bgoro Sekuritas",
  },
];
const OverviewSection = () => {
  return (
    <div>
      <div className="flex flex-row justify-between gap-4">
        <StockOverview />
        <AnalysisRating data={dummyAnalysis} />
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
