import { Options, XAxisOptions } from "highcharts";

type Props = {
  categories: XAxisOptions["categories"];
  series: Options["series"];
  width?: number;
  height?: number;
};

const getSpiderwebChartOptions = ({
  categories,
  series,
  width,
  height,
}: Props) => {
  return {
    chart: {
      polar: true,
      backgroundColor: "transparent",
      type: "scatter",
      marginLeft: 0,
      marginRight: 0,
      width: width ?? 216,
      height: height ?? 168,
    },
    pane: {
      size: "100%",
    },
    xAxis: {
      categories,
      labels: {
        style: {
          color: "white",
          fontSize: "8px",
        },
      },
      gridLineColor: "#68686F",
    },
    yAxis: {
      gridLineInterpolation: "circle",
      lineWidth: 0,
      min: 0,
      labels: {
        enabled: false,
      },
      gridLineColor: "#68686F",
    },
    series,
    plotOptions: {
      series: {
        marker: { enabled: false },
      },
    },
    responsive: {
      rules: [
        {
          condition: {
            maxWidth: 500,
          },
          chartOptions: {
            legend: {
              align: "center",
              verticalAlign: "bottom",
              layout: "horizontal",
            },
            pane: {
              size: "90%",
            },
          },
        },
      ],
    },
  } as Highcharts.Options;
};

export default getSpiderwebChartOptions;
