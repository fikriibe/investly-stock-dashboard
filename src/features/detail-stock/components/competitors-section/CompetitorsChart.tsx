import { MyChart } from "@components/molecules";
import React, { FC, useMemo } from "react";
import getSpiderwebChartOptions from "../financial-health/config";
import { SeriesOptionsType } from "highcharts";
import { MyText } from "@components/atoms";
import { formatNumberShort } from "@utils/string";

type Props = {
  categories: string[];
  data: number[];
  color?: string;
  stock?: {
    name: string;
    code: string;
    value: number;
  };
};

const CompetitorsChart: FC<Props> = ({ categories, data, stock, color }) => {
  const seriesOptions = useMemo(
    () =>
      getSeriesSpiderChart(
        data ?? [43000, 19000, 60000, 35000, 17000],
        color ?? "blue"
      ),
    [color, data]
  );
  const options = useMemo(
    () =>
      getSpiderwebChartOptions({
        categories,
        series: [seriesOptions as SeriesOptionsType],
      }),
    [categories, seriesOptions]
  );
  return (
    <div className="border border-neutral-600 rounded-[12px] items-center flex flex-col w-full px-4 py-8">
      <MyChart id="spider-web-competitors" options={options} className="mb-3" />
      <MyText variant="heading-md">{stock?.name ?? "Stock"}</MyText>
      <MyText variant="paragraph-md">{stock?.code ?? "Stock"}</MyText>
      <MyText variant="paragraph-md" color="text-neutral-500">
        Rp{formatNumberShort(stock?.value ?? 0) ?? "0"}
      </MyText>
    </div>
  );
};

export function getSeriesSpiderChart(data: number[], color: string) {
  return {
    name: "",
    data,
    type: "area",
    color,
  };
}

export default CompetitorsChart;
