import React from "react";
import {
  AnalysisRating,
  CompetitorsSection,
  HistoryFinance,
  StockPriceChart,
} from "@features/detail-stock/components";
import { useNews } from "@features/news/hooks";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import { stockService } from "@infra/services";

const FinancialHealth = dynamic(
  () =>
    import("@features/detail-stock/components/financial-health/FinancialHealth")
);

const NewsList = dynamic(
  () => import("@features/news/components/NewsList/NewsList")
);

const ExecutiveSection = dynamic(
  () =>
    import(
      "@features/detail-stock/components/executive-section/ExecutiveSection"
    )
);

const RevenueChart = dynamic(
  () => import("@features/detail-stock/components/revenue-chart/RevenueChart")
);

const OverviewSection = () => {
  const { query } = useRouter();
  const code = String(query.code).toUpperCase();

  const {
    data: stockData,
    isLoading: loadingProfile,
    refetch: refetchProfile,
  } = stockService.profile.query({ code }, { enabled: !!query.code });

  const {
    data: chartSummary,
    isLoading: loadingChart,
    refetch: refetchChart,
  } = stockService.chartSummary.query({ code }, { enabled: !!query.code });

  const {
    data: newsData,
    isLoading: newsLoading,
    refetch: refetchNews,
  } = useNews({ keyword: code, perpage: 5, enabled: !!query.code });

  const {
    data: companyLeaders,
    isLoading: companyLeadersLoading,
    refetch: refetchLeaders,
  } = stockService.companyLeader.query({ code }, { enabled: !!query.code });

  return (
    <div>
      <div className="flex flex-row justify-between gap-4">
        <FinancialHealth
          item={stockData?.data}
          health={chartSummary?.data.current}
          isLoading={loadingProfile || loadingChart}
          onRefresh={refetchProfile}
        />
        <AnalysisRating data={[]} />
      </div>
      <CompetitorsSection data={chartSummary?.data.competitor} title={code} />
      <div className="grid grid-cols-2 gap-6 w-full">
        <div className="w-full">
          <HistoryFinance />
          <NewsList
            news={newsData?.data}
            isLoading={newsLoading}
            showButton={true}
            onRefresh={refetchNews}
          />
        </div>
        <div className="w-full gap-6 flex-col flex">
          <StockPriceChart />
          <RevenueChart />
          <ExecutiveSection
            leaders={companyLeaders?.data}
            loadingLeader={companyLeadersLoading}
            onLeaderRefresh={refetchLeaders}
          />
        </div>
      </div>
    </div>
  );
};

export default OverviewSection;
