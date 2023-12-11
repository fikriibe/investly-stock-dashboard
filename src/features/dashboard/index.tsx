import React, { useState, useMemo } from "react";
import { WatchList } from "./components/WatchList";
import { localTemp } from "@infra/libs/storage";
import { MyButton, MyDivider } from "@components/atoms";
import { NewsList } from "@features/news/components";
import { PopupIndex } from "./components/PopupIndex";
import { useNews } from "@features/news/hooks";
import { watchListService } from "@infra/services";
import useWatchlist from "./hooks/useWatchlist";

const Dashboard = () => {
  const [showEditModal, setShowEditModal] = useState(false);
  const { logout } = localTemp.useAuthStore();

  const {
    data: newsData,
    isLoading: newsLoading,
    refetch: refetchNews,
  } = useNews();

  const {
    data: watchList,
    isLoading: watchlistLoading,
    refetch: refecthWatchList,
  } = watchListService.getWatchlist.query({});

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
      <div className="w-full max-w-[1232px] self-center relative flex">
        {renderPopupEdit}
      </div>
      <WatchList
        data={watchList?.data}
        isLoading={watchlistLoading}
        onEditClicked={onEdit}
        onRefresh={refecthWatchList}
        onItemDelete={addOrRemoveIndex}
      />
      <MyDivider className="mt-6" />
      <div className="grid grid-cols-2 gap-6 my-6 w-full h-fit max-w-[1232px] items-center self-center">
        <NewsList
          news={newsData?.data}
          isLoading={newsLoading}
          showButton={true}
          onRefresh={refetchNews}
        />
        {/* TODO: ADD TAB CONTENT HERE */}
      </div>
      <MyButton onClick={logout}>logout</MyButton>
    </div>
  );
};

export default Dashboard;
