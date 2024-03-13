import { getTwColor } from "@utils/color";
import { SeriesOptionsType } from "highcharts";

export const config = (
  timeSeries: (string | number)[][],
  gradation: string,
  chartColor: string
) => {
  return {
    chart: {
      backgroundColor: "transparent",
      marginLeft: 0,
      marginRight: 0,
      height: 64,
      width: 96,
    },
    tooltip: {
      enabled: false,
    },
    xAxis: {
      labels: {
        enabled: false,
      },
      title: {
        text: null,
      },
      lineWidth: 0,
      tickWidth: 0,
    },
    yAxis: {
      labels: {
        enabled: false,
      },
      title: {
        text: null,
      },
      gridLineWidth: 0,
    },
    legend: { enabled: false },
    plotOptions: {
      area: {
        fillColor: {
          linearGradient: {
            x1: 0,
            y1: 0,
            x2: 0,
            y2: 1,
          },
          stops: [
            [0, getTwColor(gradation)],
            [1, "#383842"],
          ],
        },
        marker: {
          radius: 2,
        },
        lineWidth: 1,
        states: {
          hover: {
            enabled: false,
          },
        },
        threshold: null,
      },
    },
    series: [
      {
        type: "area",
        name: "USD to EUR",
        data: timeSeries,
        color: getTwColor(chartColor),
      },
    ] as SeriesOptionsType[],
  } as Highcharts.Options;
};
