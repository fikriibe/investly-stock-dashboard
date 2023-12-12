import React, { useCallback, useEffect, useState, useMemo } from "react";
import { IndexList } from "./components/IndexList";
import { localTemp } from "@infra/libs/storage";
import { MyButton, MyDivider, MyText } from "@components/atoms";
import { NewsList } from "@features/news/components";
import { PopupIndex } from "./components/PopupIndex";
import { stockService } from "@infra/services";
import { ROUTES } from "src/routes";
import dynamic from "next/dynamic";
const MarketOverviewTable = dynamic(
  () => import("@features/market-overview/components/table"),
  { loading: () => <div className="text-center">loading...</div> }
);

const Dashboard = () => {
  const [indexData, setIndexData] = useState([]);
  // TODO: REMOVE SEARCH INDEXES
  const [searchIndexes, setSearchIndexes] = useState<any[]>([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const { logout } = localTemp.useAuthStore();
  const { data, isError, isLoading, refetch } =
    stockService.marketOverview.query({ page: 1, perpage: 10 });

  // TODO: CHANGE INTO REAL DATA (INTEGRATION)
  const dummyIndex = useMemo(() => {
    return [
      {
        id: "1",
        name: "IHSG",
        price: "7,991.06",
        priceMovement: "+9.76 (0.15%)",
        timeSeries: indexData,
      },
      {
        id: "2",
        name: "LQ45",
        price: "7,991.06",
        priceMovement: "+9.76 (0.15%)",
        timeSeries: indexData,
      },
      {
        id: "3",
        name: "Kompas 100",
        price: "7,991.06",
        priceMovement: "+9.76 (0.15%)",
        timeSeries: indexData,
      },
      {
        id: "4",
        name: "JII",
        price: "7,991.06",
        priceMovement: "+9.76 (0.15%)",
        timeSeries: indexData,
      },
      {
        id: "5",
        name: "MBX",
        price: "7,991.06",
        priceMovement: "+9.76 (0.15%)",
        timeSeries: indexData,
      },
      {
        id: "6",
        name: "IHSG",
        price: "7,991.06",
        priceMovement: "+9.76 (0.15%)",
        timeSeries: indexData,
      },
    ];
  }, [indexData]);

  // /* TODO: REMOVE DUMMY DATA */
  const getData = useCallback(async () => {
    const data = await fetch(
      "https://cdn.jsdelivr.net/gh/highcharts/highcharts@v10.3.3/samples/data/usdeur.json"
    ).then((response) => response.json());
    setIndexData(data);
  }, []);

  const onEdit = () => {
    setShowEditModal((prev) => !prev);
  };

  const onSearchIndex = (index?: string) => {
    if (index) {
      // TODO: ADD CALL API SEARCH INDEX HERE
      setSearchIndexes((prev) => [
        ...prev,
        { name: index, code: index, id: "1" },
      ]);
    } else {
      setSearchIndexes([]);
    }
  };

  const renderPopupEdit = useMemo(() => {
    return showEditModal ? (
      <PopupIndex
        className="absolute z-20 top-8 right-0"
        onCancel={onEdit}
        onDebounce={onSearchIndex}
        searchedIndexes={searchIndexes}
      />
    ) : (
      <></>
    );
  }, [searchIndexes, showEditModal]);

  useEffect(() => {
    getData();
  }, [getData]);

  return (
    <div className="flex h-fit flex-col py-6 overflow-y-auto">
      <div className="w-full max-w-[1232px] self-center relative flex">
        {renderPopupEdit}
      </div>
      <IndexList data={dummyIndex} handleClickEdit={onEdit} />
      <MyDivider className="mt-6" />
      <div className="grid grid-cols-2 gap-6 my-6 h-fit max-w-[1232px] items-center self-center">
        <NewsList showButton={true} />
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
              data={data?.data ?? []}
              isError={isError}
              isLoading={isLoading}
              refetch={refetch}
            />
          </div>
        </div>
      </div>
      <MyButton onClick={logout}>logout</MyButton>
    </div>
  );
};

export default Dashboard;
