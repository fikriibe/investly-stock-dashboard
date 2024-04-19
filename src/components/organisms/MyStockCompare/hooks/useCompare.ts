import { stockService } from "@infra/services";
import { StockType } from "@infra/services/stock/type";
import { chartColor } from "@utils/color";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function useCompare({
  code,
  withCompareChart,
}: {
  code?: string;
  withCompareChart?: boolean;
}) {
  const [emiten, setEmiten] = useState<StockType.StockList.IndexItem[]>([]);
  const [priceCompare, setPriceCompare] = useState<any>([]);
  const [timeFilter, setTimeFilter] =
    useState<StockType.ChartPrice.Request["timeframe"]>("1M");

  const { mutateAsync, isLoading } = stockService.priceChart.mutation();
  const {} = stockService.comparison.query(
    { code: code ?? "" },
    {
      enabled: !!code,
      onSuccess: (data) => {
        setEmiten(data.data);
      },
    }
  );
  const { mutate: saveComparison } = stockService.saveComparison.mutation({});

  const fetchPrice = useCallback(async () => {
    if (withCompareChart) {
      try {
        const mappedPromise = emiten.map(async (item) => {
          return await mutateAsync({ code: item.code, timeframe: timeFilter });
        });
        const result = await Promise.all(mappedPromise);
        return result.map(({ data }, idx) => ({
          name: emiten[idx].code,
          data: formatDatePrice(data),
          color: chartColor[idx],
        }));
      } catch (error) {
        return [];
      }
    }
  }, [emiten, mutateAsync, timeFilter, withCompareChart]);

  const onSaveComparison = useCallback(
    (emitens: StockType.StockList.IndexItem[]) => {
      saveComparison({
        code: code ?? "",
        comparisons: emitens.map(({ code }) => code),
      });
    },
    [code, saveComparison]
  );

  const onClickEmitenTags = useCallback(
    (emitenCode: string) => {
      if (emiten.length > 1) {
        setEmiten((prev) => {
          const saved = prev.filter((item) => item.code !== emitenCode);
          onSaveComparison(saved);
          return saved;
        });
        return;
      }
      toast.info("Minimum at least contain one item to compare");
    },
    [emiten.length, onSaveComparison]
  );

  const onChangeTimeFilter = (
    time: StockType.ChartPrice.Request["timeframe"]
  ) => {
    setTimeFilter(time);
  };

  useEffect(() => {
    if (withCompareChart) {
      fetchPrice().then((mutatedResults) => {
        setPriceCompare(mutatedResults);
      });
    }
  }, [fetchPrice, withCompareChart]);

  return {
    emiten,
    timeFilter,
    onClickEmitenTags,
    onChangeTimeFilter,
    setEmiten,
    priceCompare,
    isLoading,
    onSaveComparison,
  };
}

const formatDatePrice = (data: StockType.ChartPrice.Response["data"]) => {
  return data?.map((item) => [new Date(item.date).getTime(), item.price]);
};
