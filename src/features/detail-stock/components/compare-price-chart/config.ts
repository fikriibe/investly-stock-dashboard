import { getTwColor } from "@utils/color";
import { formatNumber } from "@utils/string";
import moment from "moment";

export interface TimeSeries {
  name: string;
  data: number[][];
}

export const generateConfig = (
  seriesData: TimeSeries[],
  chartColor: string
) => {
  return {
    chart: {
      type: "line",
      backgroundColor: "transparent",
      height: 240,
      marginLeft: 24,
      marginRight: 48,
    },
    xAxis: {
      type: "datetime",
      allowDecimals: false,
      color: "#383842",
      labels: {
        style: {
          color: "white",
        },
      },
      crosshair: true,
    },
    yAxis: {
      title: {
        text: "",
      },
      opposite: true,
      align: "right",
      enabled: true,
      gridLineColor: "#383842",
      labels: {
        align: "right",
        x: 36,
        style: {
          fontSize: "12px",
          fontFamily: "Arial, sans-serif",
          fontWeight: "bold",
          color: getTwColor("neutral-500"),
        },
      },
    },
    tooltip: {
      backgroundColor: getTwColor("neutral-700"),
      style: {
        color: "white", // Set the font color for the tooltip
      },
      formatter: function () {
        return (
          moment(this.x).format("D MMM") +
          " - " +
          `Rp ${formatNumber(this.y ?? 0)}`
        );
      },
    },
    plotOptions: {
      line: {
        // Update the plotOptions to use "line" type
        marker: {
          radius: 2,
        },
        color: getTwColor(chartColor), // Set line color
        lineWidth: 1,
        states: {
          hover: {
            lineWidth: 1,
          },
        },
        threshold: null,
      },
    },
    series: seriesData.map((series) => ({
      name: series.name,
      data: series.data,
    })) as Highcharts.SeriesOptionsType[],
  } as Highcharts.Options;
};
