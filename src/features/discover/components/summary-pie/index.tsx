import { MyText } from "@components/atoms";
import { MyChart } from "@components/molecules";
import { chartColor } from "@utils/color";
import { formatNumber } from "@utils/string";
import { SeriesPieOptions } from "highcharts";
import React, { FC, useCallback, useMemo } from "react";

type ItemSeries = {
  name: string;
  y: number;
};

type Props = {
  title: string;
  seriesData?: ItemSeries[];
};

const SummaryPie: FC<Props> = ({ title, seriesData }) => {
  const biggestData = useMemo(() => {
    if (!!seriesData?.length) {
      let maxIndex = 0;
      let maxValue = seriesData[0].y;
      for (let i = 1; i < seriesData.length; i++) {
        if (seriesData[i].y > maxValue) {
          maxValue = seriesData[i].y;
          maxIndex = i;
        }
      }
      return maxIndex;
    }
    return 0;
  }, [seriesData]);

  const getSubtitle = useCallback(() => {
    return `<div style="text-align: center; color: white; display: absolute; flex-direction: column ; align-items: center; top: -24px;">  
        <span style="font-size: 14px; font-weight: 700">${
          seriesData?.[biggestData].y
        }</span>
        <p style="font-size: 12px; font-weight: 200; margin-top: 8px">
           ${seriesData?.[biggestData].name.split(" ")[0] ?? "Terbesar"}
        </p>
    </div>`;
  }, [biggestData, seriesData]);

  return (
    <div className="border border-neutral-600 rounded-[12px] p-0">
      <MyText variant="heading-sm" containerStyle="w-full text-center mt-4">
        {title ?? "AUM"}
      </MyText>
      <div className="relative">
        <MyChart
          id="aum-by-sector-chart"
          options={{
            chart: {
              type: "pie",
              backgroundColor: "transparent",
              height: 300,
            },

            legend: {
              enabled: true,
              itemStyle: {
                color: "white",
              },
              align: "center",
              layout: "horizontal",
            },

            tooltip: {
              valueDecimals: 2,
            },

            plotOptions: {
              pie: {
                innerSize: "70%",
                borderWidth: 0,
                dataLabels: {
                  enabled: false,
                },
                showInLegend: true,
              },
            },
            colors: chartColor,
            series: [
              {
                type: "pie",
                name: "Dummy Data",
                data: seriesData as SeriesPieOptions["data"],
              },
            ],
          }}
        />
        <div className="text-center absolute top-[100px] left-0 w-full flex flex-col items-center">
          <MyText variant="heading-sm">
            {formatNumber(seriesData?.[biggestData].y)}%
          </MyText>
          <MyText variant="paragraph-sm">
            {seriesData?.[biggestData].name.split(" ")[0] ?? "Terbesar"}
          </MyText>
        </div>
      </div>
    </div>
  );
};

export default SummaryPie;
