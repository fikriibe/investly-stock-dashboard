import React, { FC, useMemo, useCallback } from "react";
import { MyIcon, MyText } from "@components/atoms";
import { MyChart } from "@components/molecules/chart";
import { config } from "./config";
import { SeriesOptionsType } from "highcharts";
import { WatchlistServiceType } from "@infra/services/watchlist/type";

interface IndexCardProp extends WatchlistServiceType.IndexItem {
  containerStyle?: string;
  onDelete?: (id: string, type?: "add" | "remove") => void;
  // TODO: ADJUST TYPE WHEN API READY
}

const IndexCard: FC<IndexCardProp> = ({
  containerStyle,
  change = 0,
  change_percentage = 0,
  code,
  chart,
  onDelete,
}) => {
  const timeSeries = useMemo(() => {
    return chart?.map((item) => [item.date, item.price]);
  }, [chart]);
  const options = useMemo(() => {
    return {
      ...config,
      series: [
        {
          type: "area",
          name: "USD to EUR",
          data: timeSeries,
          color: "#8DE4C7",
        },
      ] as SeriesOptionsType[],
    };
  }, [timeSeries]);

  const handleDelete = useCallback(() => {
    onDelete?.(code ?? "", "remove");
  }, [code, onDelete]);

  return (
    <div
      className={`w-[226px] justify-between transition-transform hover:-translate-y-1.5 hover:shadow-2xl hover:drop-shadow-2xl duration-300 ease-in-out relative flex flex-row border dark:border-neutral-600 bg-neutral-700 rounded-lg p-3 ${containerStyle}`}
    >
      <button
        onClick={handleDelete}
        className="absolute top-2 right-2 rounded-full z-10 hover:bg-surface p-1"
      >
        <MyIcon name="times" size={12} fill="neutral-400" />
      </button>
      <div>
        <MyText variant="paragraph-md">{code}</MyText>
        <MyText variant="heading-md">{change}</MyText>
        <MyText variant="paragraph-md" color="text-success-300">
          {change_percentage}
        </MyText>
      </div>
      <MyChart
        id="chart-index-card"
        className="h-16 w-24 flex"
        options={options}
      />
    </div>
  );
};

export default IndexCard;
