import React, { useState, useMemo } from "react";
import { MyButton, MyDivider, MyText } from "@components/atoms";
import { PopupIndex } from "./components/PopupIndex";
import { useNews } from "@features/news/hooks";
import { watchListService } from "@infra/services";
import useWatchlist from "./hooks/useWatchlist";
import { stockService } from "@infra/services";
import { ROUTES } from "src/routes";
import dynamic from "next/dynamic";

const LazyLoading = () => <div className="text-center">loading...</div>;

const MarketOverviewTable = dynamic(
  () => import("@features/market-overview/components/table"),
  { loading: () => <LazyLoading /> }
);

const WatchListLazy = dynamic(
  () => import("./components/WatchList/WatchList"),
  {
    loading: () => <LazyLoading />,
  }
);

const NewsListLazy = dynamic(
  () => import("@features/news/components/NewsList/NewsList"),
  {
    loading: () => <LazyLoading />,
  }
);
const TopGainerLoserLazy = dynamic(
  () => import("./components/TopGainerLoser/TopGainerLoser"),
  {
    loading: () => <LazyLoading />,
  }
);

const AnalysisRating = dynamic(
  () => import("../analytics-rating/components/list"),
  {
    loading: () => <LazyLoading />,
  }
);

const Dashboard = () => {
  const [showEditModal, setShowEditModal] = useState(false);
  const [gainerLoser, setGainerLoser] = useState<"top-gainer" | "top-loser">(
    "top-gainer"
  );
  const {
    data: MOdata,
    isError: MOIsError,
    isLoading: MoIsLoading,
    refetch: MoRefetch,
  } = stockService.marketOverview.query({ page: 1, perpage: 10 });

  const {
    data: COData,
    isLoading: COIsLoading,
    isError: COIsError,
    refetch: CORefetch,
  } = stockService.consensusOverview.query({
    perpage: 20,
    page: 1,
  });

  const {
    data: newsData,
    isLoading: newsLoading,
    refetch: refetchNews,
  } = useNews({});

  const {
    data: watchList,
    isLoading: watchlistLoading,
    refetch: refecthWatchList,
  } = watchListService.getWatchlist.query({});

  const {
    data: topGainerLoser,
    isLoading: topGainerLoserLoading,
    refetch: refetchTopGainerLoser,
  } = stockService.topGainerLoser.query(gainerLoser);

  const { addOrRemoveIndex } = useWatchlist();

  const onEdit = () => {
    setShowEditModal((prev) => !prev);
  };

  const renderPopupEdit = useMemo(() => {
    return showEditModal ? (
      <PopupIndex className="absolute z-20 top-8 right-0" onCancel={onEdit} />
    ) : (
      <></>
    );
  }, [showEditModal]);

  return (
    <div className="flex h-fit flex-col py-6 overflow-y-auto">
      <div className="w-full max-w-1232 self-center relative flex">
        {renderPopupEdit}
      </div>
      <WatchListLazy
        data={watchList?.data}
        isLoading={watchlistLoading}
        onEditClicked={onEdit}
        onRefresh={refecthWatchList}
        onItemDelete={addOrRemoveIndex}
      />
      <MyDivider className="mt-6" />
      <div className="grid grid-cols-2 gap-6 my-6 w-full h-fit max-w-1232 items-start self-center">
        <NewsListLazy
          news={newsData?.data}
          isLoading={newsLoading}
          showButton={true}
          onRefresh={refetchNews}
        />
        <div>
          <div className="border border-neutral-600 rounded-lg py-4">
            <div className="flex justify-between items-center px-4">
              <MyText variant="heading-md" color="text-neutral-100">
                Market overview
              </MyText>
              <MyButton
                variant="link"
                size="small"
                href={ROUTES.MARKET_OVERVIEW}
              >
                Show All
              </MyButton>
            </div>

            <MarketOverviewTable
              data={MOdata?.data ?? []}
              isError={MOIsError}
              isLoading={MoIsLoading}
              refetch={MoRefetch}
            />
          </div>
          <div className="border border-neutral-600 rounded-lg mt-4">
            <MyText
              variant="heading-md"
              color="text-neutral-100"
              containerStyle="px-4 pt-4 mb-1"
            >
              Top gainers & losers
            </MyText>
            <TopGainerLoserLazy
              data={topGainerLoser?.data}
              isLoading={topGainerLoserLoading}
              refetch={refetchTopGainerLoser}
              onChangeTab={(value) => setGainerLoser(value)}
            />
          </div>
          <div className="my-4">
            <AnalysisRating
              data={COData?.data ?? []}
              isLoading={COIsLoading}
              isError={COIsError}
              refetch={CORefetch}
              rightHeader={
                <MyButton variant="link" size="small" href="/analysis-rating">
                  Show all
                </MyButton>
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
