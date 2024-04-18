import { MyText } from "@components/atoms";
import { MyChart } from "@components/molecules";
import { getTwColor } from "@utils/color";
import { formatNumber, formatNumberShort } from "@utils/string";
import React, { FC } from "react";

type Series = {
  name: string;
  data: number[];
  categories: string[];
};

interface Props {
  series: Series;
  value: number;
  percentage: number;
}

const FixedIncomePerformanceChart: FC<Props> = ({ series, value }) => {
  const dummyData = {
    data: [20, 30, 40, 20, 51, 20, 51, 29, 20, 41, 60],
  };

  const percentageTextColor = true ? "text-green-300" : "text-red-300";

  return (
    <div className="border border-neutral-600 rounded-[12px] pb-4">
      <MyText variant="heading-md" containerStyle="px-4 pt-4">
        {series?.name ?? "Twelve trailing months"} : Rp{" "}
        {formatNumberShort(value)} M{" "}
        <span className={`font-normal text-sm ${percentageTextColor}`}>
          +24%
        </span>
      </MyText>
      <MyChart
        id="fixed-income-performace"
        options={{
          chart: {
            type: "column",
            backgroundColor: "transparent",
            height: 300,
            marginRight: 64,
            marginLeft: 40,
            marginTop: 40,
          },
          tooltip: {
            backgroundColor: getTwColor("neutral-700"),
            style: {
              color: "white", // Set the font color for the tooltip
            },
            formatter: function () {
              var tooltip =
                '<span style="font-size: 12px">' +
                this.point.series.name +
                "</span><br>";
              this.points?.forEach(function (point) {
                tooltip +=
                  '<span style="color:' +
                  point.color +
                  '">\u25CF</span> ' +
                  point.x +
                  ": <b>" +
                  `Rp ${formatNumber(point.y ?? 0)}` +
                  "</b><br>";
              });
              return tooltip;
            },
            shared: true,
          },
          xAxis: {
            categories: series?.categories,
            labels: {
              enabled: true,
              style: {
                color: getTwColor("neutral-500"),
              },
            },
            crosshair: true,
          },
          yAxis: {
            title: {
              text: "",
            },
            opposite: true,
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

          legend: {
            enabled: false,
          },
          credits: {
            enabled: false,
          },
          plotOptions: {
            column: {
              borderWidth: 0,
              groupPadding: 0.1,
              pointWidth: 40,
              color: getTwColor("primary-300"),
            },
          },
          series: [
            {
              name: series?.name ?? "Series A",
              data: series?.data ?? dummyData.data,
              type: "column",
            },
          ],
        }}
      />
    </div>
  );
};

export default FixedIncomePerformanceChart;
