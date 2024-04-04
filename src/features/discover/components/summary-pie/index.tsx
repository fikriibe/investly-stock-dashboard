import { MyText } from "@components/atoms";
import { MyChart } from "@components/molecules";
import { chartColor } from "@utils/color";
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
    return `<div style="text-align: center; color: white; display: flex; flex-direction: column">  
        <span style="font-size: 14px; font-weight: 700">${
          seriesData?.[biggestData].y
        }</span>
        <p style="font-size: 12px; font-weight: 200; margin-top: 8px">
           ${seriesData?.[biggestData].name.split(" ")[0] ?? "Terbesar"}
        </p>
    </div>`;
  }, [biggestData, seriesData]);

  return (
    <div className="border border-neutral-600 rounded-[12px] flex flex-col items-center justify-center p-4">
      <MyText variant="heading-sm">{title ?? "AUM"}</MyText>
      <MyChart
        id="aum-by-sector-chart"
        options={{
          chart: {
            type: "pie",
            backgroundColor: "transparent",
            height: 300,
          },
          subtitle: {
            useHTML: true,
            text: getSubtitle(),
            floating: true,
            verticalAlign: "middle",
            y: -20,
          },

          legend: {
            enabled: true,
            align: "center",
            verticalAlign: "bottom",
            layout: "horizontal",
            itemStyle: {
              fontWeight: "normal",
              fontSize: "12px",
              color: "white",
            },
          },

          tooltip: {
            valueDecimals: 2,
          },

          plotOptions: {
            pie: {
              innerSize: "70%",
              size: "85%",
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
    </div>
  );
};

export default SummaryPie;
