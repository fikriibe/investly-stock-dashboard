import { stockService } from "@infra/services";
import { debounce } from "lodash";
import {
  ChangeEventHandler,
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";
import { useClickOutside } from "src/hooks/useClickOutside";

export default function useCompareStockSearch() {
  const searchRef = useRef<HTMLInputElement>(null);
  const isFill = useRef(false);
  const [showSearch, setShowSearch] = useState(false);
  // TODO: NEED API TO GET ALL STOCK AND INDEX
  const { data, mutate, isLoading } = stockService.stockList.mutation();
  const { componentRef } = useClickOutside(() => setShowSearch(false));

  const getData = useMemo(() => debounce(mutate, 300), [mutate]);

  const onSearch = useCallback<ChangeEventHandler<HTMLInputElement>>(
    (e) => {
      const q = e.target.value;
      getData({ q, perpage: 5, page: 1, type: "STOCK" });
      isFill.current = !!q;
      setShowSearch(!!q);
    },
    [getData]
  );

  const resetSearch = useCallback(() => {
    if (searchRef.current) {
      searchRef.current.value = "";
      isFill.current = false;
      setShowSearch(false);
    }
  }, []);

  const onFocusSearch = useCallback(() => setShowSearch(true), []);

  return {
    searchRef,
    showSearch: showSearch && (!!data || isLoading),
    resetSearch,
    onSearch,
    suggestion: data?.data ?? [],
    loading: isLoading,
    containerRef: componentRef,
    onFocusSearch,
    showReset: isFill.current,
    setShowSearch,
  };
}
