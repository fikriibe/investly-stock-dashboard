import { MyChart } from "@components/molecules";
import { FinancialAssetTableRow } from "@features/detail-stock/sections/financial/config";
import { StockType } from "@infra/services/stock/type";
import { getTwColor } from "@utils/color";
import { shortMonth } from "@utils/dateFormat";
import { memo } from "react";

interface Props {
  data: StockType.FinancialAsset.Item[];
  rows: FinancialAssetTableRow[];
  colors: string[];
}

const FinancialCompareChart = ({ colors, data, rows }: Props) => {
  console.log(data, rows);
  return (
    <MyChart
      id="financial-compare"
      options={{
        colors,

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
            style: {
              color: "white",
            },
          },
        },
        xAxis: {
          categories: data.map(
            (item) => `${shortMonth(item.date)}|${item.period}`
          ),
          labels: {
            style: { color: "white" },
          },
        },
        series: rows.map((row) => ({
          type: "column",
          name: row.period,
          data: data.map((item) => item.income_statement?.revenue ?? 0),
        })),
      }}
      className="h-[400px] w-full"
    />
  );
};

export default memo(FinancialCompareChart);
