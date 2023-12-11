import { MyText } from "@components/atoms";
import { MyTableColumn } from "@components/molecules/table/config";
import { StockType } from "@infra/services/stock/type";
import {
  formatNumber,
  formatNumberShort,
  formatSymbolPercentage,
} from "@utils/string";
import Link from "next/link";

export type MarketOverviewItem = StockType.MarketOverview.Item & {
  id: string;
};

function getColorPercentage(
  num: number
): "text-success-300" | "text-error-300" {
  return num > 0 ? "text-success-300" : "text-error-300";
}

function generateSort<T>(diffFn: (item: T) => number) {
  return (arr: T[]) => arr.sort((a, b) => diffFn(a) - diffFn(b));
}

function generateSortAndCellPerformance(
  key: keyof StockType.MarketOverview.Item["performance"]
): MyTableColumn<StockType.MarketOverview.Item> {
  return {
    label: `PC ${key.toUpperCase()}`,
    align: "right",
    onSort: generateSort((item) => item.performance[key]),
    renderCell: ({ performance }) => (
      <MyText
        variant="paragraph-md"
        color={getColorPercentage(performance[key])}
      >
        {formatSymbolPercentage(performance[key])}
      </MyText>
    ),
  };
}

const overviewColumn: MyTableColumn<MarketOverviewItem>[] = [
  {
    label: "Company",
    renderCell: ({ stock }) => (
      <Link href="/" className="dark:text-primary-300">
        {stock.code}
      </Link>
    ),
    pinLeft: true,
    width: "112px",
  },
  {
    label: "Closed Price",
    align: "right",
    onSort: generateSort((item) => item.overview.closed_price),
    renderCell: (item) => (
      <MyText variant="paragraph-md">
        Rp{formatNumber(item.overview.closed_price)}
      </MyText>
    ),
  },
  {
    label: "Market Cap",
    align: "right",
    onSort: generateSort((item) => item.overview.market_cap),
    renderCell: (item) => (
      <MyText>Rp{formatNumberShort(item.overview.market_cap)}</MyText>
    ),
  },
  {
    label: "PC 1D",
    align: "right",
    onSort: generateSort((item) => item.overview.change_percentage),
    renderCell: ({ overview: { change_percentage } }) => (
      <MyText color={getColorPercentage(change_percentage)}>
        {formatSymbolPercentage(change_percentage)}
      </MyText>
    ),
  },
  {
    label: "Volume 1D",
    align: "right",
    onSort: generateSort((item) => item.overview.volume),
    renderCell: (item) => (
      <MyText>Rp{formatNumber(item.overview.volume)}</MyText>
    ),
  },
  {
    label: "PE",
    align: "right",
    onSort: generateSort((item) => item.overview.pe),
    renderCell: (item) => <MyText>{formatNumber(item.overview.pe)}x</MyText>,
  },
  {
    label: "Sector",
    renderCell: (item) => <MyText>{item.overview.sector}</MyText>,
  },
];

const performanceColumn: MyTableColumn<MarketOverviewItem>[] = [
  overviewColumn[0],
  {
    label: "Price",
    align: "right",
    onSort: generateSort((item) => item.performance.price),
    renderCell: (item) => (
      <MyText variant="paragraph-md">
        Rp{formatNumber(item.performance.price)}
      </MyText>
    ),
  },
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
  {
    label: "Total Revenue",
    align: "right",
    onSort: generateSort((item) => item.incomeStatement?.revenue),
    renderCell: (item) => (
      <MyText>Rp{formatNumberShort(item.incomeStatement?.revenue)}</MyText>
    ),
  },
  {
    label: "Rev. Growth",
    align: "right",
    onSort: generateSort((item) => item.incomeStatement.revenue_growth),
    renderCell: ({ incomeStatement }) => (
      <MyText color={getColorPercentage(incomeStatement?.revenue_growth)}>
        {formatSymbolPercentage(incomeStatement?.revenue_growth)}
      </MyText>
    ),
  },
  {
    label: "Gross Profit",
    align: "right",
    onSort: generateSort((item) => item.incomeStatement?.gross_profit),
    renderCell: (item) => (
      <MyText>Rp{formatNumberShort(item.incomeStatement?.gross_profit)}</MyText>
    ),
  },
  {
    label: "Op. Income",
    align: "right",
    onSort: generateSort((item) => item.incomeStatement?.operating_income),
    renderCell: (item) => (
      <MyText>
        Rp{formatNumberShort(item.incomeStatement?.operating_income)}
      </MyText>
    ),
  },
  {
    label: "Net Income",
    align: "right",
    onSort: generateSort((item) => item.incomeStatement?.net_income),
    renderCell: (item) => (
      <MyText>Rp{formatNumberShort(item.incomeStatement?.net_income)}</MyText>
    ),
  },
  {
    label: "EBITDA",
    align: "right",
    onSort: generateSort((item) => item.incomeStatement?.ebitda),
    renderCell: (item) => (
      <MyText>Rp{formatNumberShort(item.incomeStatement?.ebitda)}</MyText>
    ),
  },
  {
    label: "EPS Diluted",
    align: "right",
    onSort: generateSort((item) => item.incomeStatement?.eps_diluted),
    renderCell: (item) => (
      <MyText>Rp{formatNumberShort(item.incomeStatement?.eps_diluted)}</MyText>
    ),
  },
  {
    label: "EPS Diluted Growth",
    align: "right",
    onSort: generateSort((item) => item.incomeStatement?.eps_diluted_growth),
    renderCell: ({ incomeStatement }) => (
      <MyText color={getColorPercentage(incomeStatement?.eps_diluted_growth)}>
        {formatSymbolPercentage(incomeStatement?.eps_diluted_growth)}
      </MyText>
    ),
  },
];

const valuationColumn: MyTableColumn<MarketOverviewItem>[] = [
  overviewColumn[0],
  overviewColumn[2],
  overviewColumn[5],
  {
    label: "PEG",
    align: "right",
    onSort: generateSort((item) => item.valuation.peg),
    renderCell: (item) => <MyText>{formatNumber(item.valuation.peg)}x</MyText>,
  },
  {
    label: "PS",
    align: "right",
    onSort: generateSort((item) => item.valuation.ps),
    renderCell: (item) => <MyText>{formatNumber(item.valuation.ps)}x</MyText>,
  },
  {
    label: "PB",
    align: "right",
    onSort: generateSort((item) => item.valuation.pb),
    renderCell: (item) => <MyText>{formatNumber(item.valuation.pb)}x</MyText>,
  },
  {
    label: "PCF",
    align: "right",
    onSort: generateSort((item) => item.valuation.pcf),
    renderCell: (item) => <MyText>{formatNumber(item.valuation.pcf)}x</MyText>,
  },
  {
    label: "PFCF",
    align: "right",
    onSort: generateSort((item) => item.valuation.pfcf),
    renderCell: (item) => <MyText>{formatNumber(item.valuation.pfcf)}x</MyText>,
  },
  {
    label: "Enterprise Value",
    align: "right",
    onSort: generateSort((item) => item.valuation.enterprise_value),
    renderCell: (item) => (
      <MyText variant="paragraph-md">
        Rp{formatNumber(item.valuation.enterprise_value)}
      </MyText>
    ),
  },
];

export const marketOverColumn = {
  overview: overviewColumn,
  performance: performanceColumn,
  incomeStatement: incomeStatementColumn,
  valuation: valuationColumn,
};
