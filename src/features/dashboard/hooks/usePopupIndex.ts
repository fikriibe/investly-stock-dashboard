import { watchListService } from "@infra/services";
import { useMemo, useState, useCallback, useEffect } from "react";
export default function usePopupIndex() {
  const [selectedIndex, setSelectedIndex] = useState<string[]>([]);
  const [keyword, setKeyword] = useState<string>();

  const { isLoading: loadingSaveWatchlist, mutate } =
    watchListService.addRemoveWatchlist.mutation();

  const { refetch: searchIndex, data: searchIndexResult } =
    watchListService.searchIndex.query(
      { q: keyword, type: "INDEX" },
      { enabled: false }
    );

  const saveAddedIndex = useCallback(() => {
    mutate({ stock_code: selectedIndex[0] });
  }, [mutate, selectedIndex]);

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
      setSelectedIndex((prev) => [...prev, code]);
    },
    [getStateSelected]
  );

  const isButtonSaveValid = useMemo(
    () => !!selectedIndex.length,
    [selectedIndex.length]
  );

  console.log(selectedIndex, "RENDER");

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
