import React, { useCallback, useEffect, useState, useMemo } from "react";
import { IndexList } from "./components/IndexList";
import { localTemp } from "@infra/libs/storage";
import { MyButton, MyDivider } from "@components/atoms";
import { NewsList } from "@features/news/components";
import { PopupIndex } from "./components/PopupIndex";
import { useNews } from "@features/news/hooks/useNews";

const Dashboard = () => {
  const [indexData, setIndexData] = useState([]);
  // TODO: REMOVE SEARCH INDEXES
  const [searchIndexes, setSearchIndexes] = useState<any[]>([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const { logout } = localTemp.useAuthStore();
  const { data: newsData, isLoading: newsLoading } = useNews();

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
      <div className="grid grid-cols-2 gap-6 my-6 w-full h-fit max-w-[1232px] items-center self-center">
        <NewsList
          news={newsData?.data}
          isLoading={newsLoading}
          showButton={true}
        />
        {/* TODO: ADD TAB CONTENT HERE */}
      </div>
      <MyButton onClick={logout}>logout</MyButton>
    </div>
  );
};

export default Dashboard;
