import { MyButton, MyIcon, MyText } from "@components/atoms";
import { MyChart } from "@components/molecules";
import { FinancialAssetTableRow } from "@features/detail-stock/sections/financial/config";
import { getTwColor } from "@utils/color";
import { shortMonth } from "@utils/dateFormat";
import { formatNumber, formatNumberShort } from "@utils/string";
import { Options, SeriesOptionsType } from "highcharts";
import { memo, useMemo } from "react";

interface Props<T = FinancialAssetTableRow & { color: string }> {
  rows: T[];
  onDismiss: (data: T) => void;
}

const FinancialCompareChart = ({ rows, onDismiss }: Props) => {
  const optionChart = useMemo<Options>(() => {
    const categories: string[] = [];
    const series = rows.map<SeriesOptionsType>((row, index) => {
      return {
        type: row.chartType || "column",
        name: row.period,
        color: row.color,
        data: row.data
          ? Object.entries(row.data).map(([date, value]) => {
              if (!index) {
                categories.push(shortMonth(date));
              }
              return typeof value === "number" ? value : 0;
            })
          : [],
      };
    });
    return {
      chart: { backgroundColor: "transparent" },
      plotOptions: {
        column: {
          borderColor: "transparent",
        },
      },
      yAxis: {
        gridLineColor: getTwColor("neutral-700"),
        title: {
          text: "",
        },
        labels: {
          formatter: (props) => `${formatNumberShort(Number(props.value))}`,
          style: {
            color: "white",
          },
        },
      },
      xAxis: {
        type: "category",
        categories,
        labels: {
          style: { color: "white" },
        },
      },
      tooltip: {
        formatter: function () {
          return `${this.x}<br/><span style="color:${
            this.color
          };font-size:18px;">•</span> <p style="font-size:14px">${
            this.series.name
          }: <strong>${formatNumber(Number(this.y))}</strong></p>`;
        },
      },
      series,
    };
  }, [rows]);

  if (!rows.length) {
    return null;
  }
  return (
    <>
      <MyChart
        id="financial-compare"
        options={{
          ...optionChart,
          // colors,
        }}
        className="h-[400px] w-full"
      />
      <div className="mx-4 border border-neutral-700 py-3 flex flex-col gap-1 rounded-lg">
        {rows.map((item, index) => (
          <div key={index} className="flex items-center px-4">
            <div
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: item.color }}
            />
            <MyText textClass="mr-auto ml-2" variant="paragraph-sm">
              {item.period}
            </MyText>
            <MyButton
              size="small"
              isIcon
              variant="link"
              onClick={() => onDismiss(item)}
            >
              <MyIcon
                name="times"
                width={16}
                height={16}
                fill={getTwColor("neutral-500")}
              />
            </MyButton>
          </div>
        ))}
      </div>
    </>
  );
};

export default memo(FinancialCompareChart);
