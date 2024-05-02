import React, { useState } from "react";
import {
  AnalysisRating,
  CompetitorsSection,
  StockPriceChart,
} from "@features/detail-stock/components";
import { useNews } from "@features/news/hooks";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import { stockService } from "@infra/services";
import { StockType } from "@infra/services/stock/type";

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

const HistoryFinance = dynamic(
  () =>
    import("@features/detail-stock/components/history-finance/HistoryFinance")
);

const OverviewSection = () => {
  const { query } = useRouter();
  const code = String(query.code)?.toUpperCase();
  const [priceTimeframe, setPriceTimeframe] =
    useState<StockType.ChartPrice.Request["timeframe"]>("1M");

  const onChangeFilter = (time: StockType.ChartPrice.Request["timeframe"]) => {
    setPriceTimeframe(time);
  };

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

  const {
    data: historyFinancial,
    isLoading: historyFinancialLoading,
    refetch: refetchFinancialHistory,
    dataUpdatedAt: historyFinancialUpdatedAt,
  } = stockService.financialV2.query(
    { code, period: "annual", timeframe: "10Y", currency: "IDR" },
    { enabled: !!query.code }
  );

  const { data: priceData } = stockService.price.query(
    { code },
    { enabled: !!query.code }
  );

  const {
    data: priceChart,
    isLoading: isPriceChartLoading,
    refetch: refetchPriceChart,
  } = stockService.priceChart.query(
    { code, timeframe: priceTimeframe },
    { enabled: !!query.code }
  );

  const {
    data: consensus,
    isError: isErrorConsensus,
    isLoading: isLoadingConsensus,
    refetch: refetchConsensus,
    error: errorConsensus,
  } = stockService.consensusDetail.query({ code }, { enabled: !!query.code });

  return (
    <div>
      <div className="flex flex-row justify-between gap-4">
        <FinancialHealth
          code={code}
          item={stockData?.data}
          health={chartSummary?.data.current}
          isLoading={loadingProfile || loadingChart}
          onRefresh={refetchProfile}
        />
        <AnalysisRating
          consensus={consensus?.data}
          isError={isErrorConsensus}
          isLoading={isLoadingConsensus}
          onRefresh={refetchConsensus}
          errorMessages={errorConsensus?.message}
        />
      </div>
      <CompetitorsSection
        data={chartSummary?.data.competitor}
        code={code}
        isLoading={loadingChart}
        onRefresh={refetchChart}
      />
      <div className="grid grid-cols-2 gap-6 w-full">
        <div className="w-full">
          <HistoryFinance
            data={historyFinancial?.data}
            updateAt={historyFinancialUpdatedAt}
            isLoading={historyFinancialLoading}
            onRefresh={refetchFinancialHistory}
          />
          <NewsList
            news={newsData?.data}
            isLoading={newsLoading}
            showButton={true}
            onRefresh={refetchNews}
            customHref={`/news?stock=${code}`}
          />
        </div>
        <div className="w-full gap-6 flex-col flex">
          <StockPriceChart
            stockData={priceData?.data}
            onPressFilter={onChangeFilter}
            timeFrame={priceTimeframe}
            priceData={priceChart?.data}
            isLoading={isPriceChartLoading}
            refetchChart={refetchPriceChart}
          />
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
