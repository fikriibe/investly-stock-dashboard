import React, { FC, useMemo, useCallback } from "react";
import { MyIcon, MyText } from "@components/atoms";
import { MyChart } from "@components/molecules/chart";
import { config } from "./config";
import { SeriesOptionsType } from "highcharts";
import { TimeSeriesDataPoint } from "@type/general";

interface IndexCardProp {
  containerStyle?: string;
  timeSeries?: TimeSeriesDataPoint[];
  name?: string;
  price?: string;
  priceMovement?: string;
  id?: string;
  onDelete?: (id: string) => void;
  // TODO: ADJUST TYPE WHEN API READY
}

const IndexCard: FC<IndexCardProp> = ({
  containerStyle,
  timeSeries,
  name = "USD to EUR",
  price = 0,
  priceMovement = 0,
  id,
  onDelete,
}) => {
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
    onDelete?.(id ?? "");
  }, [id, onDelete]);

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
        <MyText variant="paragraph-md">{name}</MyText>
        <MyText variant="heading-md">{price}</MyText>
        <MyText variant="paragraph-md" color="text-success-300">
          {priceMovement}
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
