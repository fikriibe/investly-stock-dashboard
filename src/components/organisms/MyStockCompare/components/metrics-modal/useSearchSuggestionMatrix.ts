import { useDebounce } from "@hooks/useDebounce";
import { stockService } from "@infra/services";
import { StockType } from "@infra/services/stock/type";
import { setAnimation } from "highcharts";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export function useSearchSuggestionMatrix() {
  const searchRef = useRef<HTMLInputElement>(null);
  const [keyword, setKeyword] = useState("");
  const [suggestion, setSuggestion] = useState<StockType.Matrix[]>([]);

  const showReset = useMemo(() => keyword.length > 0, [keyword.length]);

  const searchKeyword = useDebounce(keyword, 2000);

  const { isLoading: isLoadingSuggestion, mutate: fetchSuggestion } =
    stockService.listMatrixDictByKeyword.mutation({
      onSuccess: ({ data }) => {
        setSuggestion(data);
      },
    });

  const resetSuggestion = useCallback(() => {
    if (searchRef.current) {
      searchRef.current.value = "";
    }
    setKeyword("");
    setSuggestion([]);
  }, []);

  const onChangeInput = useCallback(
    (event: React.FormEvent<HTMLInputElement>) => {
      setKeyword(event.currentTarget.value);
    },
    []
  );

  useEffect(() => {
    if (searchKeyword.length >= 2) {
      fetchSuggestion({ q: searchKeyword });
    } else {
      resetSuggestion();
    }
  }, [fetchSuggestion, resetSuggestion, searchKeyword]);

  return {
    suggestion,
    showReset,
    resetSuggestion,
    onChangeInput,
    searchRef,
  };
}
