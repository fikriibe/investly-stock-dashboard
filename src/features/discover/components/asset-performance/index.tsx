import { MyText } from "@components/atoms";
import { MyComparePriceChart } from "@components/molecules";
import { TimeSeries } from "@components/molecules/compare-price-chart/config";
import { StockType } from "@infra/services/stock/type";
import { getTwColor } from "@utils/color";
import React, { useState } from "react";

const AssetPerformance = () => {
  const [priceTimeframe, setPriceTimeframe] =
    useState<StockType.ChartPrice.Request["timeframe"]>("1M");

  const onChangeTimeFilter = (
    time: StockType.ChartPrice.Request["timeframe"]
  ) => {
    setPriceTimeframe(time);
  };

  function generateData() {
    var data = [];
    var startDate = new Date(2024, 2, 1); // March 1, 2024
    var endDate = new Date(2024, 2, 30); // March 30, 2024

    for (var d = startDate; d <= endDate; d.setDate(d.getDate() + 1)) {
      var date = new Date(d);
      var timestamp = date.getTime();
      var value = Math.floor(Math.random() * 100) + 1; // Random value between 1 and 100
      data.push([timestamp, value]);
    }

    return data;
  }

  const dummyData: TimeSeries[] = [
    {
      name: "Asset 1",
      data: generateData(),
      color: getTwColor("neutral-100") ?? "",
    },
    {
      name: "Asset 2",
      data: generateData(),
      color: getTwColor("primary-300") ?? "",
    },
  ];

  return (
    <div className="border border-neutral-600 rounded-[12px] h-fit">
      <div className="p-4">
        <MyText variant="heading-md">Performance</MyText>
      </div>
      <MyComparePriceChart
        data={dummyData}
        timeFrame={priceTimeframe}
        onPressFilter={onChangeTimeFilter}
      />
    </div>
  );
};

export default AssetPerformance;
