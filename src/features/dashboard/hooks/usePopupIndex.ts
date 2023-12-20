import { watchListService } from "@infra/services";
import { useMemo, useState, useCallback, useEffect } from "react";
import { toast } from "react-toastify";
import useWatchlist from "./useWatchlist";
import { useQueryClient } from "@tanstack/react-query";
import { API_URL } from "@infra/config";
import { WatchlistServiceType } from "@infra/services/watchlist/type";
export default function usePopupIndex({
  closePopup,
}: {
  closePopup?: () => void;
}) {
  const [selectedIndex, setSelectedIndex] = useState<string[]>([]);
  const [keyword, setKeyword] = useState<string>();
  const queryClient = useQueryClient();
  const currentList =
    queryClient.getQueryData<WatchlistServiceType.WatchList.Response>([
      `Q_${API_URL}_watch-list`,
      {},
    ]);

  const onSuccess = () => {
    setKeyword("");
    setSelectedIndex([]);
  };

  const { addOrRemoveIndex, loadingSaveWatchlist } = useWatchlist(
    onSuccess,
    closePopup
  );

  const saveAddedIndex = () => {
    addOrRemoveIndex(selectedIndex[0], "add");
  };

  const {
    refetch: searchIndex,
    data: searchIndexResult,
    isFetching,
  } = watchListService.searchIndex.query(
    { q: keyword, type: "INDEX" },
    { enabled: false }
  );

  const getStateSelected = useCallback(
    (code: string) => {
      return selectedIndex.includes(code);
    },
    [selectedIndex]
  );

  const actionItemIndex = useCallback(
    (code: string) => {
      if (getStateSelected(code)) {
        setSelectedIndex((prev) => prev.filter((item) => item !== code));
        return;
      }
      if (currentList?.data.find((item) => item?.code === code)) {
        toast.info("Already added to watchlist");
        return;
      }
      setSelectedIndex((prev) => {
        //TODO: IF LATER CAN ADD MULTIPLE INDEX, REMOVE THIS CONDITION
        if (prev.length === 1) {
          toast.info("Can only choose one index at a time");
          return prev;
        }
        return [...prev, code];
      });
    },
    [currentList?.data, getStateSelected]
  );

  const isButtonSaveValid = useMemo(
    () => !!selectedIndex.length,
    [selectedIndex.length]
  );

  useEffect(() => {
    if (keyword) {
      searchIndex();
    }
  }, [keyword, searchIndex]);

  return {
    isButtonSaveValid,
    loadingSaveWatchlist,
    isFetching,
    actionItemIndex,
    searchIndexResult,
    saveAddedIndex,
    getStateSelected,
    searchIndex,
    setKeyword,
    keyword,
  };
}
