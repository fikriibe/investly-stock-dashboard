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
      marginLeft: 0,
      marginRight: 0,
      width: width ?? 216,
      height: height ?? 168,
    },
    pane: {
      size: "70%",
    },
    xAxis: {
      categories,
      labels: {
        formatter: function () {
          const index = this.axis.categories.indexOf(this.value.toString());
          const customRotations = [32, 90, -32, 32, -90, -32];
          const rotation = customRotations[index] || 0;
          return `<div style="transform: rotate(${rotation}deg);">${this.value}</div>`;
        },
        useHTML: true,
        style: {
          color: "white",
          fontSize: "10px",
        },
        distance: 12,
        align: "center",
      },
      tickmarkPlacement: "on",
      gridLineColor: "#68686F",
      lineWidth: 0,
      gridZIndex: 2,
    },
    yAxis: {
      gridLineInterpolation: "circle",
      lineWidth: 0,
      tickAmount: 4,
      min: 0,
      max: 5,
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
