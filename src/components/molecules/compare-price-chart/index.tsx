import { MyFilter, MyIcon, MyText } from "@components/atoms";
import { MyChart, MyEmptyList } from "@components/molecules";
import { StockType } from "@infra/services/stock/type";
import { Spinner } from "flowbite-react";
import React, { FC, useMemo } from "react";
import { ARRAY_FILTER } from "../../../features/detail-stock/components/stock-price-chart/config";
import { TimeSeries, generateConfig } from "./config";

type Props = {
  data?: TimeSeries[];
  isLoading?: boolean;
  timeFrame?: StockType.ChartPrice.Request["timeframe"];
  onPressFilter?: (time: StockType.ChartPrice.Request["timeframe"]) => void;
  refetchChart?: () => void;
};

const MyComparePriceChart: FC<Props> = ({
  data,
  isLoading,
  timeFrame,
  onPressFilter,
  refetchChart,
}) => {
  const filterContent = useMemo(() => {
    return ARRAY_FILTER.map((item, idx) => (
      <MyFilter
        key={idx}
        active={item === timeFrame}
        onClick={() => onPressFilter?.(item)}
        isFull
      >
        {item}
      </MyFilter>
    ));
  }, [onPressFilter, timeFrame]);

  const chartContent = useMemo(() => {
    if (!isLoading && !!data?.length) {
      return (
        <div className="w-full">
          <MyChart id="stock-price-chart" options={generateConfig(data)} />
          <div className="flex px-4 pt-2 flex-row items-center gap-2">
            <MyIcon name="info-circle" fill="primary-300" size={16} />
            <MyText variant="special-xs" color="text-neutral-500">
              Data delayed by 5 minutes
            </MyText>
          </div>
        </div>
      );
    }
    if (isLoading) {
      return <Spinner size="lg" color="purple" aria-label="Loader" />;
    }
    return <MyEmptyList onRefresh={refetchChart} />;
  }, [data, isLoading, refetchChart]);

  return (
    <div className="w-full">
      <div className="flex flex-row gap-3 px-4 justify-around mb-4">
        {filterContent}
      </div>
      <div className="flex items-center justify-center h-[300px] w-full">
        {chartContent}
      </div>
    </div>
  );
};

export default MyComparePriceChart;
