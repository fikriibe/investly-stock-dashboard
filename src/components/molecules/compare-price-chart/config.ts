import { getTwColor } from "@utils/color";
import { formatNumber } from "@utils/string";
import moment from "moment";

export interface TimeSeries {
  name: string;
  data: number[][];
  color: string;
}

export const generateConfig = (seriesData: TimeSeries[]) => {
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
        var tooltip =
          '<span style="font-size: 12px">' +
          moment(this.x).format("DD MMM YYYY") +
          "</span><br>";
        this.points?.forEach(function (point) {
          tooltip +=
            '<span style="color:' +
            point.color +
            '">\u25CF</span> ' +
            point.series.name +
            ": <b>" +
            `Rp ${formatNumber(point.y ?? 0)}` +
            "</b><br>";
        });
        return tooltip;
      },
      shared: true,
    },
    plotOptions: {
      line: {
        marker: {
          radius: 2,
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
    series: seriesData.map(({ name, data, color }) => ({
      name,
      data,
      color,
    })) as Highcharts.SeriesOptionsType[],
  } as Highcharts.Options;
};
