import { MyFilter, MyIcon, MyText } from "@components/atoms";
import { MyChart, MyEmptyList } from "@components/molecules";
import React, { FC, useMemo } from "react";
import { ARRAY_FILTER, addRupiahPrefix, generateConfig } from "./config";
import { getColorForValue } from "@utils/color";
import { StockType } from "@infra/services/stock/type";
import { formatNumberShort } from "@utils/string";
import { TWColor } from "@type/general";
import { Spinner } from "flowbite-react";

type Props = {
  stockData?: StockType.Price.Response["data"];
  priceData?: StockType.ChartPrice.Response["data"];
  timeFrame?: StockType.ChartPrice.Request["timeframe"];
  onPressFilter?: (time: StockType.ChartPrice.Request["timeframe"]) => void;
  refetchChart?: () => void;
  isLoading?: boolean;
};

const StockPriceChart: FC<Props> = ({
  stockData,
  priceData,
  timeFrame,
  onPressFilter,
  isLoading,
  refetchChart,
}) => {
  //TODO: CHANGE VALUE OF DECONSTRUCT
  const {
    change,
    change_percentage,
    day_high,
    day_low,
    eps,
    market_cap,
    open,
    pe,
    previous_close,
    price,
    year_high,
    year_low,
  } = stockData || {};

  const timeSeries = useMemo(() => {
    if (!!priceData?.length) {
      return priceData?.map((item) => [
        new Date(item.date).getTime(),
        item.price,
      ]);
    }
    return [];
  }, [priceData]);

  const options = generateConfig(
    timeSeries,
    change ?? 0 < 0 ? "error-400" : "success-300"
  );

  const filterContent = useMemo(() => {
    return ARRAY_FILTER.map((item, idx) => (
      <MyFilter
        key={idx}
        active={item === timeFrame}
        onClick={() => onPressFilter?.(item)}
      >
        {item}
      </MyFilter>
    ));
  }, [onPressFilter, timeFrame]);

  const chartContent = useMemo(() => {
    if (!isLoading && !!timeSeries.length) {
      return (
        <div className="w-full">
          <MyChart id="stock-price-chart" options={options} />
          <div className="flex px-4 pt-4 flex-row items-center gap-2">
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
  }, [isLoading, options, refetchChart, timeSeries.length]);

  return (
    <div className="border border-neutral-600 rounded-[12px] w-full h-fit overflow-hidden">
      <div className="flex flex-row gap-3 py-4 border-b border-neutral-600 px-4 justify-around mb-4">
        {filterContent}
      </div>
      <div className="flex items-center justify-center h-[300px] w-full">
        {chartContent}
      </div>
      <div className="grid grid-cols-3 border-t gap-4 border-neutral-600 py-4 mt-4">
        <div className="px-4">
          <InfoItem
            title={"Prev"}
            value={previous_close ?? 0}
            valueFormater={addRupiahPrefix}
          />
          <InfoItem
            title={"Last"}
            value={price ?? 0}
            valueFormater={addRupiahPrefix}
            valueColor={getColorForValue(price)}
          />
          <InfoItem
            title={"Chg"}
            value={change ?? 0}
            valueFormater={addRupiahPrefix}
            valueColor={getColorForValue(change)}
          />
          <InfoItem
            title={"%"}
            value={change_percentage ?? 0}
            valueColor={getColorForValue(change)}
          />
        </div>
        <div className="px-4">
          <InfoItem
            title={"Open"}
            value={open ?? 0}
            valueFormater={addRupiahPrefix}
            valueColor={getColorForValue(open)}
          />
          <InfoItem
            title={"Day High"}
            value={day_high ?? 0}
            valueFormater={addRupiahPrefix}
          />
          <InfoItem
            title={"Day Low"}
            value={day_low ?? 0}
            valueFormater={addRupiahPrefix}
            valueColor={getColorForValue(day_low)}
          />
          <InfoItem title={"EPS"} value={eps ?? 0} />
        </div>
        <div className="px-4">
          <InfoItem title={"PE"} value={pe ?? 0} />
          <InfoItem
            title={"Market"}
            value={market_cap}
            valueFormater={(number) => `Rp ${formatNumberShort(number)}`}
          />
          <InfoItem
            title={"Year High"}
            value={year_high ?? 0}
            valueFormater={addRupiahPrefix}
          />
          <InfoItem
            title={"Year Low"}
            value={year_low ?? 0}
            valueFormater={addRupiahPrefix}
            valueColor={getColorForValue(year_low)}
          />
        </div>
      </div>
    </div>
  );
};

//#region CHILD ITEM
const InfoItem = ({
  title,
  value,
  valueFormater,
  valueColor,
}: {
  value?: number;
  title?: string;
  valueFormater?: (value: number) => number | string;
  valueColor?: `text-${TWColor}`;
}) => {
  let displayValue: number | string;
  if (valueFormater) {
    displayValue = valueFormater(value ?? 0);
  } else {
    displayValue = value ?? 0;
  }
  return (
    <div className="flex flex-row justify-between py-1">
      <MyText variant="paragraph-md" color="text-neutral-100">
        {title ?? "-"}
      </MyText>
      <MyText variant="paragraph-md" color={valueColor ?? "text-neutral-500"}>
        {displayValue ?? 0}
      </MyText>
    </div>
  );
};

//#endregion

export default StockPriceChart;
