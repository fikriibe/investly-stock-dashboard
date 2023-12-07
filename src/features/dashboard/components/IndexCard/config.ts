export const config: Highcharts.Options = {
  chart: {
    backgroundColor: "transparent",
    marginLeft: 0,
    marginRight: 0,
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
          [0, "#556F66"],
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
  legend: { enabled: false },
}
