import { StockType } from "@infra/services/stock/type";
import { getTwColor } from "@utils/color";
import { formatNumber } from "@utils/string";
import moment from "moment";

const ARRAY_FILTER: StockType.ChartPrice.Request["timeframe"][] = [
  "1D",
  "1W",
  "1M",
  "3M",
  "YTD",
  "1Y",
  "3Y",
  "5Y",
];
const generateConfig = (data: number[][], chartColor: string) => {
  return {
    chart: {
      type: "area",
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
        name: "Chart Series",
        color: getTwColor(chartColor),
        data,
      },
    ] as Highcharts.SeriesOptionsType[],
  } as Highcharts.Options;
};

const addRupiahPrefix = (value: number) => {
  let tempVal = "";
  if (value > 0) {
    tempVal = `Rp ${value}`;
  } else {
    tempVal = `-Rp ${value.toString().replace(/-/g, "")}`;
  }
  return `${tempVal}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export { generateConfig, ARRAY_FILTER, addRupiahPrefix };
