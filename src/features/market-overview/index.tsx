import { MyText } from "@components/atoms";
import { MyBreadCrumbs, MyPagination } from "@components/molecules";
import { stockService } from "@infra/services";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import { useRef } from "react";
import { Typograhpy } from "@utils/contants";
import usePrev from "src/hooks/usePrev";
import StockOverview from "./components/stock-overview/StockOverview";
import CompetitorsSection from "./components/competitors-chart/CompetitorsSection";
import AnalysisRatings from "./components/analysis-ratings/AnalysisRatings";
import StockPriceChart from "./components/stock-price-chart/StockPriceChart";
const MarketOverviewTable = dynamic(() => import("./components/table"), {
  loading: () => <div className="text-center">loading...</div>,
});

const MarketOverview = () => {
  const selectRef = useRef<HTMLSelectElement>(null);
  const { query, replace, pathname } = useRouter();
  const page = Number((query?.page as string) || 1);
  const perpage = Number((query?.perpage as string) || 10);

  const { data, isLoading, isError, refetch } =
    stockService.marketOverview.query({
      page,
      perpage,
    });

  const lastPage = usePrev(
    data?.meta.last_page,
    (val) => typeof val === "number"
  );

  return (
    <div className="max-w-6xl mx-auto mb-[60px]">
      <MyBreadCrumbs paths="market-overview" className="my-6" />
      <div className="flex flex-row justify-between gap-4">
        <StockOverview />
        <AnalysisRatings />
      </div>
      <StockPriceChart />
      <CompetitorsSection />
      <div className="rounded-lg border border-neutral-600 pt-4 pb-1">
        <MyText variant="heading-md" textClass="ml-4">
          Market overview
        </MyText>
        <MarketOverviewTable
          data={data?.data ?? []}
          isError={isError}
          isLoading={isLoading}
          refetch={refetch}
        />
      </div>
      <div className="flex items-center mt-4">
        <MyText variant="paragraph-md">Row per page</MyText>
        <select
          id="perpage"
          ref={selectRef}
          onChange={(e) =>
            replace({
              pathname,
              query: { ...query, perpage: selectRef.current?.value },
            })
          }
          className={`rounded-full fs-12 bg-surface text-white h-full pl-3 pr-7 ml-2 mr-4  ${Typograhpy["button-sm"]}`}
        >
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={30}>30</option>
          <option value={50}>50</option>
        </select>
        <MyPagination
          totalPages={lastPage || 1}
          currentPage={page}
          onPageChange={(newPage) =>
            replace({
              pathname,
              query: { ...query, page: newPage },
            })
          }
        />
      </div>
    </div>
  );
};

export default MarketOverview;
