import { MyChart } from "@components/molecules";
import React, { FC, useMemo } from "react";
import getSpiderwebChartOptions from "../financial-health/config";
import { SeriesOptionsType } from "highcharts";
import { MyText } from "@components/atoms";
import { formatNumberShort } from "@utils/string";
import Link from "next/link";

type Props = {
  categories: string[];
  data: number[];
  color?: string;
  stock?: {
    name: string;
    code: string;
    market_cap: number;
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

  if (!stock) {
    return null;
  }

  return (
    <div className="items-center flex flex-col w-full px-4 py-8">
      <MyChart id="spider-web-competitors" options={options} className="mb-8" />
      <Link
        href={`/stock/${stock.code}`}
        className="text-center hover:underline text-white"
      >
        <MyText variant="heading-md" textClass="text-center">
          {stock.name ?? "Stock"}
        </MyText>
        <MyText variant="paragraph-md">{stock.code ?? "Stock"}</MyText>
      </Link>

      <MyText variant="paragraph-md" color="text-neutral-500">
        Rp {formatNumberShort(stock.market_cap ?? 0) ?? "0"}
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
