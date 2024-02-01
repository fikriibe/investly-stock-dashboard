import { StockType } from "@infra/services/stock/type";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function useCompare({ code }: { code?: string | string[] }) {
  //TODO: CAN CHANGE INTO TANSTACK CACHE
  const [emiten, setEmiten] = useState<StockType.StockList.IndexItem[]>([]);
  const [timeFilter, setTimeFilter] =
    useState<StockType.ChartPrice.Request["timeframe"]>("1M");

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

  //TODO: GET REAL PRICE
  const price = [
    {
      name: "Series 1",
      data: [
        [Date.UTC(2022, 0, 1), 10],
        [Date.UTC(2022, 1, 1), 15],
        [Date.UTC(2022, 2, 1), 20],
      ],
    },
    {
      name: "Series 2",
      data: [
        [Date.UTC(2022, 0, 1), 5],
        [Date.UTC(2022, 1, 1), 12],
        [Date.UTC(2022, 2, 1), 18],
      ],
    },
  ];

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
    price,
  };
}
