import React, { FC } from "react";
import { MyText } from "@components/atoms";
import { MyChart } from "@components/molecules/chart";

interface IndexCardProp {
  containerStyle?: string;
  data?: any[];
}

const IndexCard: FC<IndexCardProp> = ({ containerStyle, data }) => {
  return (
    <div
      className={`w-[226px] flex flex-row border dark:border-neutral-600 rounded-lg p-3 ${containerStyle}`}
    >
      <div>
        <MyText variant="paragraph-md">IHSG</MyText>
        <MyText variant="heading-md">6,991</MyText>
        <MyText
          variant="paragraph-md"
          color="text-success-300"
        >{`+4.41(0.12)`}</MyText>
      </div>
      <MyChart
        id="chart-index-card"
        className="h-16 w-[96px] flex ml-4"
        options={{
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
                  [1, "#24242E"],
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
              data: data,
              color: "#8DE4C7",
            },
          ],
          legend: { enabled: false },
        }}
      />
    </div>
  );
};

export default IndexCard;
