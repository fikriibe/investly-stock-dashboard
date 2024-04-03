import { MyText } from "@components/atoms";
import { MyChart } from "@components/molecules";
import { getTwColor } from "@utils/color";
import { Options } from "highcharts";
import { useMemo } from "react";

const DashboardAUM = () => {
  const color = getTwColor("neutral-500");
  const color700 = getTwColor("neutral-700");

  return (
    <div className="border border-neutral-600 rounded-xl">
      <MyText variant="heading-md" textClass="m-4">
        AUM
      </MyText>
      <hr className="border-neutral-600" />
      <div className="p-4">
        <MyText variant="paragraph-sm" color="text-neutral-100">
          IDR
        </MyText>
        <MyText variant="heading-lg" textClass="mt-1 mb-5">
          Rp454,48 B
        </MyText>
        <MyChart
          id="aum"
          options={{
            chart: {
              backgroundColor: "transparent",
              height: 250,
            },
            yAxis: {
              opposite: true,
              title: { text: "" },
              gridLineColor: color700,
              labels: {
                style: {
                  color,
                },
              },
            },
            xAxis: {
              labels: {
                style: {
                  color,
                },
              },
            },
            plotOptions: {
              area: {
                marker: {
                  enabled: false,
                },
                color: getTwColor("primary-500"),
                fillColor: {
                  linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                  stops: [
                    [0, getTwColor("primary-500") ?? ""],
                    [1, "#24242E"],
                  ],
                },
              },
            },

            series: [{ data: [100, 345, 299, 588, 399], type: "area" }],
          }}
        />
      </div>
    </div>
  );
};

export default DashboardAUM;
