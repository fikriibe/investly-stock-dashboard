import { getTwColor } from "@utils/color";
import { formatNumber } from "@utils/string";
import moment from "moment";

const generateConfig = (data: number[][], chartColor: string) => {
  return {
    chart: {
      type: "area",
      backgroundColor: "transparent",
      height: 400,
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
        return formatNumber(this.y ?? 0) + " " + moment(this.x).format("HH:hh");
      },
    },
    plotOptions: {
      area: {
        marker: {
          radius: 2,
        },
        fillColor: {
          linearGradient: {
            x1: 0,
            y1: 0,
            x2: 0,
            y2: 1,
          },
          stops: [
            [0, getTwColor(chartColor)],
            [1, "#383842"],
          ],
        },
        lineWidth: 1,
        states: {
          hover: {
            lineWidth: 1,
          },
        },
        threshold: null,
      },
    },
    series: [
      {
        name: "USSR/Russia",
        color: getTwColor(chartColor),
        data,
      },
    ] as Highcharts.SeriesOptionsType[],
  } as Highcharts.Options;
};

export default generateConfig;
