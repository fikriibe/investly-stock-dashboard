import { MyFilter, MyText } from "@components/atoms";
import { MyChart } from "@components/molecules";
import React, { FC, useMemo, useState } from "react";
import generateConfig from "./config";
import { getColorForValue } from "@utils/color";

type Props = {
  stockData?: {
    prev: number;
    last: number;
    change: number;
    change_percentage: number;
    frequency: number;
    open: number;
    high: number;
    low: number;
    f_buy: number;
    lot: number;
    value: number;
    avg: number;
    f_sell: number;
  };
  priceData?: number[][];
};

const arrayFilter = ["1D", "1W", "1M", "3M", "YTD", "1Y", "3Y", "5Y"];

const StockPriceChart: FC<Props> = ({ stockData, priceData }) => {
  const [timeFilter, setTimeFilter] = useState("1D");
  //TODO: CHANGE VALUE OF DECONSTRUCT
  const {
    prev,
    last,
    change,
    change_percentage,
    frequency,
    avg,
    f_buy,
    f_sell,
    high,
    lot,
    low,
    open,
    value,
  } = stockData || {};
  //TODO: REMOVE GENERATE DATA FUNCTION
  const generateDateTimeSeries = () => {
    const startDate = new Date("2023-01-01");
    const endDate = new Date("2023-01-31");
    const seriesData = [];
    let currentDate = new Date(startDate);
    while (currentDate <= endDate) {
      const timestamp = currentDate.getTime();
      seriesData.push([timestamp, Math.random() * 100]);
      currentDate.setDate(currentDate.getDate() + 1);
    }
    return seriesData;
  };

  const options = generateConfig(generateDateTimeSeries(), "error-300");

  const filterContent = useMemo(() => {
    const onPressFilter = (time: string) => setTimeFilter(time);
    return arrayFilter.map((item, idx) => (
      <MyFilter
        key={idx}
        active={item === timeFilter}
        onClick={() => onPressFilter(item)}
      >
        {item}
      </MyFilter>
    ));
  }, [timeFilter]);

  return (
    <div className="border border-neutral-600 rounded-[12px] w-full h-fit overflow-hidden">
      <div className="flex flex-row gap-3 py-4 border-b border-neutral-600 px-4 justify-around mb-4">
        {filterContent}
      </div>
      <MyChart id="stock-price-chart" options={options} />
      <div className="grid grid-cols-3 border-t gap-4 border-neutral-600 py-4 mt-4">
        <div className="px-4">
          <InfoItem title={"Prev"} value={prev ?? 0} />
          <InfoItem title={"Last"} value={last ?? 0} />
          <InfoItem title={"Chg"} value={change ?? 0} />
          <InfoItem title={"%"} value={change_percentage ?? 0} />
          <InfoItem title={"Freq"} value={frequency ?? 0} />
        </div>
        <div className="px-4">
          <InfoItem title={"Open"} value={open ?? 0} />
          <InfoItem title={"High"} value={high ?? 0} />
          <InfoItem title={"Low"} value={low ?? 0} />
          <InfoItem title={"F Buy"} value={f_buy ?? 0} />
        </div>
        <div className="px-4">
          <InfoItem title={"Lot"} value={lot ?? 0} />
          <InfoItem title={"Val"} value={value ?? 0} />
          <InfoItem title={"Avg"} value={avg ?? 0} />
          <InfoItem title={"F Sell"} value={f_sell ?? 0} />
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
}: {
  value?: number;
  title?: string;
  valueFormater?: (value: number) => number;
}) => {
  const valueColor = getColorForValue(value);
  let displayValue: number;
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
      <MyText variant="paragraph-md" color={valueColor}>
        {displayValue ?? 0}
      </MyText>
    </div>
  );
};
//#endregion

export default StockPriceChart;
