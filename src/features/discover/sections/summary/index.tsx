import SummaryAum from "@features/discover/components/summary-aum";
import SummarySector from "@features/discover/components/summary-by-sector";
import SummaryHoldingList from "@features/discover/components/summary-holding-list";
import SummaryPie from "@features/discover/components/summary-pie";

const DiscoverSummary = () => {
  return (
    <>
      <SummaryAum />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">
        <SummaryPie
          title="By Sector"
          seriesData={[
            { name: "Pertambangan", y: 250 },
            { name: "Perdagangan & Invest", y: 150 },
            { name: "Aneka Industri", y: 200 },
            { name: "Keuangan", y: 180 },
            { name: "Ind. Dasar & Kimia", y: 220 },
          ]}
        />
        <SummarySector />
        <SummaryPie
          title="By Asset Type"
          seriesData={[
            { name: "Equity", y: 250 },
            { name: "Fixed Income", y: 150 },
            { name: "Others", y: 200 },
          ]}
        />
      </div>
      <SummaryHoldingList />
    </>
  );
};

export default DiscoverSummary;
