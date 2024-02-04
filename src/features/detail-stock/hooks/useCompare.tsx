import { stockService } from "@infra/services";
import { StockType } from "@infra/services/stock/type";
import { chartColor } from "@utils/color";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function useCompare({ code }: { code?: string | string[] }) {
  //TODO: CAN CHANGE INTO TANSTACK CACHE
  const [emiten, setEmiten] = useState<StockType.StockList.IndexItem[]>([]);
  const [priceCompare, setPriceCompare] = useState<any>([]);
  const [timeFilter, setTimeFilter] =
    useState<StockType.ChartPrice.Request["timeframe"]>("1M");

  const { mutateAsync, isLoading } = stockService.priceChart.mutation();

  const fetchPrice = useCallback(async () => {
    const mappedPromise = emiten.map(async (item) => {
      return await mutateAsync({ code: item.code, timeframe: timeFilter });
    });
    const result = await Promise.all(mappedPromise);
    return result.map(({ data }, idx) => ({
      name: emiten[idx].code,
      data: formatDatePrice(data),
      color: chartColor[idx],
    }));
  }, [emiten, mutateAsync, timeFilter]);

  const onClickEmitenTags = (code: string) => {
    if (emiten.length > 1) {
      setEmiten((prev) => prev.filter((item) => item.code !== code));
      //TODO: SAVE PREFERENCE
      return;
    }
    toast.info("Minimum at least contain one item to compare");
  };

  const onChangeTimeFilter = (
    time: StockType.ChartPrice.Request["timeframe"]
  ) => {
    setTimeFilter(time);
  };

  useEffect(() => {
    fetchPrice().then((mutatedResults) => {
      setPriceCompare(mutatedResults);
    });
  }, [fetchPrice]);

  useEffect(() => {
    //TODO: GETCOMPARISON
    setEmiten([
      {
        id: "655eecdfca1c439c20628a48",
        code: "BBCA",
        name: "PT Bank Central Asia Tbk",
        logo_url: "https://assets.investly.id/symbol-logo/BBCA.png",
        sector: "",
      },
      {
        id: "65703c643aa5d8902033c5fd",
        code: "IHSG",
        name: "Index Harga Saham Gabungan",
        logo_url: "-",
        sector: "",
      },
    ]);
  }, []);
  return {
    emiten,
    timeFilter,
    onClickEmitenTags,
    onChangeTimeFilter,
    setEmiten,
    priceCompare,
  };
}

const formatDatePrice = (data: StockType.ChartPrice.Response["data"]) => {
  return data?.map((item) => [new Date(item.date).getTime(), item.price]);
};
