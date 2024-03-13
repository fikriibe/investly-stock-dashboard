import React, { FC, useMemo, useCallback } from "react";
import { MyIcon, MyText } from "@components/atoms";
import { MyChart } from "@components/molecules/chart";
import { config } from "./config";
import { WatchlistServiceType } from "@infra/services/watchlist/type";
import { formatNumber, formatSymbolPercentage } from "@utils/string";
import { getColorForValue } from "@utils/color";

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
  price,
  onDelete,
}) => {
  const timeSeries = useMemo(() => {
    return chart
      ?.map((item) => [item.date, item.price])
      .filter((item) => item[1]);
  }, [chart]);

  const options = useMemo(() => {
    const chartColor = change >= 0 ? "success-300" : "error-300";
    const gradation = change >= 0 ? "success-700" : "error-700";
    return {
      ...config(timeSeries, gradation, chartColor),
    };
  }, [change, timeSeries]);

  const handleDelete = useCallback(() => {
    onDelete?.(code ?? "", "remove");
  }, [code, onDelete]);

  return (
    <div
      className={`w-[226px] h-[88px] justify-between transition-transform hover:-translate-y-1.5 hover:shadow-2xl hover:drop-shadow-2xl duration-300 ease-in-out relative flex flex-row border dark:border-neutral-600 bg-neutral-700 rounded-lg p-3 ${containerStyle}`}
    >
      <button
        onClick={handleDelete}
        className="absolute top-2 right-2 rounded-full z-10 hover:bg-surface p-1"
      >
        <MyIcon name="times" size={12} fill="neutral-400" />
      </button>
      <div>
        <MyText variant="paragraph-md">{code}</MyText>
        <MyText variant="heading-md">{formatNumber(price)}</MyText>
        <MyText variant="paragraph-md" color={getColorForValue(change)}>
          {`${formatNumber(change)} (${formatSymbolPercentage(
            change_percentage
          )})`}
        </MyText>
      </div>
      <div className="absolute right-3">
        <MyChart
          id="chart-index-card"
          className="h-16 w-20 flex"
          options={options}
        />
      </div>
    </div>
  );
};

export default IndexCard;
