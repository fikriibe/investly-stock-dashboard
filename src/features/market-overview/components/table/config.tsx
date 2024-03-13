import { MyText } from "@components/atoms";
import { MyTableColumn } from "@components/molecules/table/config";
import { StockType } from "@infra/services/stock/type";
import {
  formatNumber,
  formatNumberShort,
  formatSymbolPercentage,
} from "@utils/string";
import Link from "next/link";
import { FC } from "react";

export type MarketOverviewItem = StockType.MarketOverview.Item & {
  id: string;
};

function generateColumnNumber<T>({
  selector,
  renderCell,
  ...params
}: Omit<MyTableColumn<T>, "renderCell" | "onSort"> & {
  selector: (item: T) => number | undefined;
  renderCell: FC<number>;
}): MyTableColumn<T> {
  return {
    ...params,
    onSort: (arr) =>
      arr.sort((a, b) => (selector(a) || 0) - (selector(b) || 0)),
    renderCell: (item) => {
      const val = selector(item);
      if (!val) {
        return <span className="text-neutral-500">-</span>;
      }
      return renderCell(val);
    },
  };
}

function generateSortAndCellPerformance(
  key: keyof StockType.MarketOverview.Item["performance"]
): MyTableColumn<StockType.MarketOverview.Item> {
  return generateColumnNumber({
    label: `PC ${key?.toUpperCase()}`,
    align: "right",
    selector: (item) => item.performance?.[key],
    renderCell: renderCellPercentage,
  });
}

function renderCellPercentage(val: number) {
  return (
    <MyText
      color={
        !val
          ? "text-neutral-300"
          : val > 0
          ? "text-success-300"
          : "text-error-300"
      }
    >
      {formatSymbolPercentage(val)}
    </MyText>
  );
}

const overviewColumn: MyTableColumn<MarketOverviewItem>[] = [
  {
    label: "Company",
    renderCell: ({ stock }) => (
      <Link href={`/stock/${stock.code}`} className="dark:text-primary-300">
        {stock.code}
      </Link>
    ),
    pinLeft: true,
    width: "112px",
  },
  generateColumnNumber({
    label: "Closed Price",
    align: "right",
    selector: (item) => item.overview?.closed_price,
    renderCell: (val) => <MyText>Rp {formatNumber(val)}</MyText>,
  }),
  generateColumnNumber({
    label: "Market Cap",
    align: "right",
    selector: (item) => item.overview?.market_cap,
    renderCell: (val) => <MyText>Rp {formatNumberShort(val)}</MyText>,
  }),
  generateColumnNumber({
    label: "PC 1D",
    align: "right",
    selector: (item) => item.overview?.change_percentage,
    renderCell: renderCellPercentage,
  }),
  generateColumnNumber({
    label: "Volume 1D",
    align: "right",
    selector: (item) => item.overview?.volume,
    renderCell: (val) => <MyText>Rp {formatNumber(val)}</MyText>,
  }),
  generateColumnNumber({
    label: "PE",
    align: "right",
    selector: (item) => item.overview?.pe,
    renderCell: (val) => <MyText>{formatNumber(val)}x</MyText>,
  }),
  {
    label: "Sector",
    renderCell: (item) => <MyText>{item.overview?.sector}</MyText>,
  },
];

const performanceColumn: MyTableColumn<MarketOverviewItem>[] = [
  overviewColumn[0],
  generateColumnNumber({
    label: "Price",
    align: "right",
    selector: (item) => item.performance?.price,
    renderCell: (val) => <MyText>Rp {formatNumber(val)}</MyText>,
  }),
  generateSortAndCellPerformance("1d"),
  generateSortAndCellPerformance("1m"),
  generateSortAndCellPerformance("3m"),
  generateSortAndCellPerformance("6m"),
  generateSortAndCellPerformance("1y"),
  generateSortAndCellPerformance("5y"),
  generateSortAndCellPerformance("ytd"),
  generateSortAndCellPerformance("max"),
];

export const incomeStatementColumn: MyTableColumn<MarketOverviewItem>[] = [
  overviewColumn[0],
  generateColumnNumber({
    label: "Total Revenue",
    align: "right",
    selector: (item) => item.income_statement?.revenue,
    renderCell: (val) => <MyText>Rp {formatNumberShort(val)}</MyText>,
  }),
  generateColumnNumber({
    label: "Rev. Growth",
    align: "right",
    selector: (item) => item.income_statement?.revenue_growth,
    renderCell: renderCellPercentage,
  }),
  generateColumnNumber({
    label: "Gross Profit",
    align: "right",
    selector: (item) => item.income_statement?.gross_profit,
    renderCell: (val) => <MyText>Rp {formatNumberShort(val)}</MyText>,
  }),
  generateColumnNumber({
    label: "Op. Income",
    align: "right",
    selector: (item) => item.income_statement?.operating_income,
    renderCell: (val) => <MyText>Rp {formatNumberShort(val)}</MyText>,
  }),
  generateColumnNumber({
    label: "Net Income",
    align: "right",
    selector: (item) => item.income_statement?.net_income,
    renderCell: (val) => <MyText>Rp {formatNumberShort(val)}</MyText>,
  }),
  generateColumnNumber({
    label: "EBITDA",
    align: "right",
    selector: (item) => item.income_statement?.ebitda,
    renderCell: (val) => <MyText>Rp {formatNumberShort(val)}</MyText>,
  }),
  generateColumnNumber({
    label: "EPS Diluted",
    align: "right",
    selector: (item) => item.income_statement?.eps_diluted,
    renderCell: (val) => <MyText>Rp {formatNumberShort(val)}</MyText>,
  }),
  generateColumnNumber({
    label: "EPS Diluted Growth",
    align: "right",
    selector: (item) => item.income_statement?.eps_diluted_growth,
    renderCell: renderCellPercentage,
  }),
];

const valuationColumn: MyTableColumn<MarketOverviewItem>[] = [
  overviewColumn[0],
  overviewColumn[2],
  overviewColumn[5],
  generateColumnNumber({
    label: "PEG",
    align: "right",
    selector: (item) => item.valuation?.peg,
    renderCell: (val) => <MyText>{formatNumber(val)}x</MyText>,
  }),
  generateColumnNumber({
    label: "PS",
    align: "right",
    selector: (item) => item.valuation?.ps,
    renderCell: (val) => <MyText>{formatNumber(val)}x</MyText>,
  }),
  generateColumnNumber({
    label: "PB",
    align: "right",
    selector: (item) => item.valuation?.pb,
    renderCell: (val) => <MyText>{formatNumber(val)}x</MyText>,
  }),
  generateColumnNumber({
    label: "PCF",
    align: "right",
    selector: (item) => item.valuation?.pcf,
    renderCell: (val) => <MyText>{formatNumber(val)}x</MyText>,
  }),
  generateColumnNumber({
    label: "PFCF",
    align: "right",
    selector: (item) => item.valuation?.pfcf,
    renderCell: (val) => <MyText>{formatNumber(val)}x</MyText>,
  }),
  generateColumnNumber({
    label: "Enterp rise Value",
    align: "right",
    selector: (item) => item.valuation?.enterprise_value,
    renderCell: (val) => <MyText>Rp {formatNumber(val)}</MyText>,
  }),
];

export const marketOverColumn = {
  overview: overviewColumn,
  performance: performanceColumn,
  incomeStatement: incomeStatementColumn,
  valuation: valuationColumn,
};
