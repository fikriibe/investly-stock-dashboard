import { MyText } from "@components/atoms";
import { MyTableColumn } from "@components/molecules/table/config";
import {
  formatNumber,
  formatNumberShort,
  formatSymbolPercentage,
} from "@utils/string";
import Link from "next/link";

//#region dummy
interface DummyData {
  id: string;
  code: string;
  previous_close: number;
  market_cap: number;
  change_percentage: number;
  volume: number;
  pe: number;
  sector: string;
}

const dataItem: DummyData = {
  id: "TLKM",
  code: "TLKM",
  previous_close: 5000,
  market_cap: 6500000000,
  change_percentage: 20,
  volume: 400,
  pe: 20,
  sector: "Teknologi",
};

export const data = Array(10)
  .fill(dataItem)
  .map((data, index) => ({ ...data, id: index.toString() })) as DummyData[];
//#endregion

function getColorPercentage(
  num: number
): "text-success-300" | "text-error-300" {
  return num > 0 ? "text-success-300" : "text-error-300";
}

const overviewColumn: MyTableColumn<DummyData>[] = [
  {
    label: "Company",
    renderCell: ({ code }) => (
      <Link href="/" className="dark:text-primary-300">
        {code}
      </Link>
    ),
    pinLeft: true,
  },
  {
    label: "Closed Price",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.previous_close - b.previous_close),
    renderCell: ({ previous_close }) => (
      <MyText variant="paragraph-md">Rp{formatNumber(previous_close)}</MyText>
    ),
  },
  {
    label: "Market Cap",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.market_cap - b.market_cap),
    renderCell: ({ market_cap }) => (
      <MyText>Rp{formatNumberShort(market_cap)}</MyText>
    ),
  },
  {
    label: "PC 1D",
    align: "right",
    onSort: (arr) =>
      arr.sort((a, b) => a.change_percentage - b.change_percentage),
    renderCell: ({ change_percentage }) => (
      <MyText color={getColorPercentage(change_percentage)}>
        {formatSymbolPercentage(change_percentage)}
      </MyText>
    ),
  },
  {
    label: "Volume 1D",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.volume - b.volume),
    renderCell: ({ volume }) => <MyText>Rp{formatNumber(volume)}</MyText>,
  },
  {
    label: "PE",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.pe - b.pe),
    renderCell: ({ pe }) => <MyText>{formatNumber(pe)}x</MyText>,
  },
  {
    label: "Sector",
    renderCell: ({ sector }) => <MyText>{sector}</MyText>,
  },
];

const performanceColumn: MyTableColumn<DummyData>[] = [
  overviewColumn[0],
  {
    label: "Price",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.previous_close - b.previous_close),
    renderCell: ({ previous_close }) => (
      <MyText variant="paragraph-md">Rp{formatNumber(previous_close)}</MyText>
    ),
  },
  {
    label: "PC 1D",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.previous_close - b.previous_close),
    renderCell: ({ change_percentage }) => (
      <MyText
        variant="paragraph-md"
        color={getColorPercentage(change_percentage)}
      >
        {formatSymbolPercentage(change_percentage)}
      </MyText>
    ),
  },
  {
    label: "Perf. 1W",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.previous_close - b.previous_close),
    renderCell: ({ change_percentage }) => (
      <MyText
        variant="paragraph-md"
        color={getColorPercentage(change_percentage)}
      >
        {formatSymbolPercentage(change_percentage)}
      </MyText>
    ),
  },
  {
    label: "Perf. 1W",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.previous_close - b.previous_close),
    renderCell: ({ change_percentage }) => (
      <MyText
        variant="paragraph-md"
        color={getColorPercentage(change_percentage)}
      >
        {formatSymbolPercentage(change_percentage)}
      </MyText>
    ),
  },
  {
    label: "Perf. 1M",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.previous_close - b.previous_close),
    renderCell: ({ change_percentage }) => (
      <MyText
        variant="paragraph-md"
        color={getColorPercentage(change_percentage)}
      >
        {formatSymbolPercentage(change_percentage)}
      </MyText>
    ),
  },
  {
    label: "Perf. 3M",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.previous_close - b.previous_close),
    renderCell: ({ change_percentage }) => (
      <MyText
        variant="paragraph-md"
        color={getColorPercentage(change_percentage)}
      >
        {formatSymbolPercentage(change_percentage)}
      </MyText>
    ),
  },
  {
    label: "Perf. 6M",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.previous_close - b.previous_close),
    renderCell: ({ change_percentage }) => (
      <MyText
        variant="paragraph-md"
        color={getColorPercentage(change_percentage)}
      >
        {formatSymbolPercentage(change_percentage)}
      </MyText>
    ),
  },
  {
    label: "Perf. 1Y",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.previous_close - b.previous_close),
    renderCell: ({ change_percentage }) => (
      <MyText
        variant="paragraph-md"
        color={getColorPercentage(change_percentage)}
      >
        {formatSymbolPercentage(change_percentage)}
      </MyText>
    ),
  },
  {
    label: "Perf. 5Y",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.previous_close - b.previous_close),
    renderCell: ({ change_percentage }) => (
      <MyText
        variant="paragraph-md"
        color={getColorPercentage(change_percentage)}
      >
        {formatSymbolPercentage(change_percentage)}
      </MyText>
    ),
  },
  {
    label: "Perf. YTD",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.previous_close - b.previous_close),
    renderCell: ({ change_percentage }) => (
      <MyText
        variant="paragraph-md"
        color={getColorPercentage(change_percentage)}
      >
        {formatSymbolPercentage(change_percentage)}
      </MyText>
    ),
  },
  {
    label: "Perf. AT",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.previous_close - b.previous_close),
    renderCell: ({ change_percentage }) => (
      <MyText
        variant="paragraph-md"
        color={getColorPercentage(change_percentage)}
      >
        {formatSymbolPercentage(change_percentage)}
      </MyText>
    ),
  },
];

export const incomeStatementColumn: MyTableColumn<DummyData>[] = [
  overviewColumn[0],
  {
    label: "Total Revenue",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.market_cap - b.market_cap),
    renderCell: ({ market_cap }) => (
      <MyText>Rp{formatNumberShort(market_cap)}</MyText>
    ),
  },
  {
    label: "Rev. Growth",
    align: "right",
    onSort: (arr) =>
      arr.sort((a, b) => a.change_percentage - b.change_percentage),
    renderCell: ({ change_percentage }) => (
      <MyText color={getColorPercentage(change_percentage)}>
        {formatSymbolPercentage(change_percentage)}
      </MyText>
    ),
  },
  {
    label: "Gross Profit",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.market_cap - b.market_cap),
    renderCell: ({ market_cap }) => (
      <MyText>Rp{formatNumberShort(market_cap)}</MyText>
    ),
  },
  {
    label: "Op. Income",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.market_cap - b.market_cap),
    renderCell: ({ market_cap }) => (
      <MyText>Rp{formatNumberShort(market_cap)}</MyText>
    ),
  },
  {
    label: "Net Income",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.market_cap - b.market_cap),
    renderCell: ({ market_cap }) => (
      <MyText>Rp{formatNumberShort(market_cap)}</MyText>
    ),
  },
  {
    label: "EBITDA",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.market_cap - b.market_cap),
    renderCell: ({ market_cap }) => (
      <MyText>Rp{formatNumberShort(market_cap)}</MyText>
    ),
  },
  {
    label: "EPS Diluted",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.market_cap - b.market_cap),
    renderCell: ({ market_cap }) => (
      <MyText>Rp{formatNumberShort(market_cap)}</MyText>
    ),
  },
  {
    label: "EPS Diluted Growth",
    align: "right",
    onSort: (arr) =>
      arr.sort((a, b) => a.change_percentage - b.change_percentage),
    renderCell: ({ change_percentage }) => (
      <MyText color={getColorPercentage(change_percentage)}>
        {formatSymbolPercentage(change_percentage)}
      </MyText>
    ),
  },
];

const valuationColumn: MyTableColumn<DummyData>[] = [
  overviewColumn[0],
  overviewColumn[2],
  overviewColumn[5],
  {
    label: "PEG",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.pe - b.pe),
    renderCell: ({ pe }) => <MyText>{formatNumber(pe)}x</MyText>,
  },
  {
    label: "PS",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.pe - b.pe),
    renderCell: ({ pe }) => <MyText>{formatNumber(pe)}x</MyText>,
  },
  {
    label: "PB",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.pe - b.pe),
    renderCell: ({ pe }) => <MyText>{formatNumber(pe)}x</MyText>,
  },
  {
    label: "PCF",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.pe - b.pe),
    renderCell: ({ pe }) => <MyText>{formatNumber(pe)}x</MyText>,
  },
  {
    label: "PFCF",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.pe - b.pe),
    renderCell: ({ pe }) => <MyText>{formatNumber(pe)}x</MyText>,
  },
  {
    label: "Enterprise Value",
    align: "right",
    onSort: (arr) => arr.sort((a, b) => a.previous_close - b.previous_close),
    renderCell: ({ previous_close }) => (
      <MyText variant="paragraph-md">Rp{formatNumber(previous_close)}</MyText>
    ),
  },
];

export const marketOverColumn = {
  overview: overviewColumn,
  performance: performanceColumn,
  incomeStatement: incomeStatementColumn,
  valuation: valuationColumn,
};
