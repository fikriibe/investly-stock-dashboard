import { stockService } from "@infra/services";
import { useCallback, useEffect, useMemo, useState } from "react";
import { isEqual } from "lodash";
import { toast } from "react-toastify";

type Props = { code: string; onClose?: () => void; prevCompetitors?: string[] };
export default function useEditCompetitors({
  code,
  onClose,
  prevCompetitors,
}: Props) {
  const [keyword, setKeyword] = useState<string>();
  const [selectedCompetitors, setSelectedCompetitors] = useState<string[]>([]);

  const { refetch: refetchChart } = stockService.chartSummary.query(
    { code },
    { enabled: false }
  );

  const { data: profile } = stockService.profile.query(
    { code },
    { enabled: false }
  );

  const {
    data,
    refetch,
    isLoading: isLoadingStockList,
  } = stockService.stockList.query(
    { perpage: 800, type: "STOCK", q: keyword, sector: profile?.data?.sector },
    { enabled: false }
  );

  const onSettled = () => {
    setKeyword("");
    setSelectedCompetitors([]);
    onClose?.();
  };

  const onSuccess = () => {
    refetchChart();
    toast.success("Success updating competitors!");
  };

  const onError = () => {
    toast.error(
      "Whoops, the system failed to save your list. Please try again."
    );
  };

  const { mutate, isLoading: isLoadingSave } =
    stockService.updateStock.mutation({
      onSuccess,
      onError,
      onSettled,
    });

  const onSaveUpdate = useCallback(() => {
    mutate({ code, competitors: selectedCompetitors });
  }, [code, mutate, selectedCompetitors]);

  const getStateSelected = useCallback(
    (code: string) => {
      return selectedCompetitors.includes(code);
    },
    [selectedCompetitors]
  );

  const onAddTempCompetitors = useCallback(
    (code: string) => {
      if (getStateSelected(code)) {
        setSelectedCompetitors((prev) => prev.filter((item) => item !== code));
        return;
      }
      setSelectedCompetitors((prev) => [code, ...prev]);
    },
    [getStateSelected]
  );

  const isButtonSaveValid = useMemo(
    () =>
      !!selectedCompetitors.length &&
      selectedCompetitors.length <= 4 &&
      !isEqual(prevCompetitors?.sort(), selectedCompetitors.sort()),
    [prevCompetitors, selectedCompetitors]
  );

  useEffect(() => {
    refetch();
  }, [keyword, refetch]);

  return {
    data,
    keyword,
    isButtonSaveValid,
    selectedCompetitors,
    setSelectedCompetitors,
    setKeyword,
    getStateSelected,
    isLoadingStockList,
    isLoadingSave,
    onAddTempCompetitors,
    onSaveUpdate,
  };
}
