import { watchListService } from "@infra/services";
import { useMemo, useState, useCallback, useEffect } from "react";
import { toast } from "react-toastify";
import useWatchlist from "./useWatchlist";
export default function usePopupIndex({
  closePopup,
}: {
  closePopup?: () => void;
}) {
  const [selectedIndex, setSelectedIndex] = useState<string[]>([]);
  const [keyword, setKeyword] = useState<string>();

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

  const { refetch: searchIndex, data: searchIndexResult } =
    watchListService.searchIndex.query(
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
      setSelectedIndex((prev) => {
        //TODO: IF LATER CAN ADD MULTIPLE INDEX, REMOVE THIS CONDITION
        if (prev.length === 1) {
          toast.info("Can only choose one index at a time");
          return prev;
        }
        return [...prev, code];
      });
    },
    [getStateSelected]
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
    actionItemIndex,
    searchIndexResult,
    saveAddedIndex,
    getStateSelected,
    searchIndex,
    setKeyword,
  };
}
