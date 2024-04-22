import { MyText } from "@components/atoms";
import { Column } from "@components/organisms/MyStockCompare/components/compare-table";
import { getColorForValue } from "@utils/color";
import { formatNumber, formatSymbolPercentage } from "@utils/string";

export type Dummy = {
  id: string;
  code: string;
  name: string;
  price: number;
  pricePercentage: number;
  fair: number;
  fairPercentage: number;
  beta5Year: number;
  cashPerTotalCap: number;
  debtPerCap: number;
  currentRatio: number;
  zScore: number;
  grossProfit: number;
  operMargin: number;
  taxMargin: number;
  roCommonEquity: number;
  roAsset: number;
  roInvestedCap: number;
};

export type Table<T> = {
  title: string;
  column: Column<T>[];
};

export type MetricModalHandler = {
  show: () => void;
};

export function randomPercentage() {
  return Math.random() * 200 - 100;
}

export function randomAmount() {
  return Math.random() * 10000;
}

export function randomX() {
  return Math.random() * 5;
}

export function filterByNum<T extends Object>(key: keyof T) {
  return (q: string, data: T) => {
    const filter = q.match(/(<|>)\s*(\d+)/);
    if (!filter) {
      return true;
    }
    if (filter[1] === ">") {
      return +data[key] > +filter[2];
    }
    return +data[key] < +filter[2];
  };
}

export function generateMeterFair(value: number) {
  if ((value + 100) / 2 > 50) {
    return "fair";
  }
  return "unfair";
}

export const tableMarketView: Table<Dummy> = {
  title: "Market View",
  column: [
    {
      label: "Price",
      renderCell: ({ price, pricePercentage }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">Rp {formatNumber(price)}</MyText>
          <MyText
            variant="paragraph-sm"
            color={getColorForValue(pricePercentage)}
          >
            {formatSymbolPercentage(pricePercentage)}
          </MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("price"),
      },
      minWidth: "224px",
    },
    {
      label: "Fair Value",
      renderCell: ({ fair, fairPercentage }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">Rp {formatNumber(fair)}</MyText>
          <MyText
            variant="paragraph-sm"
            color={getColorForValue(fairPercentage)}
          >
            {formatSymbolPercentage(fairPercentage)}
          </MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("fair"),
      },
      minWidth: "224px",
    },
    {
      label: "Fair Value Label",
      renderCell: ({ fairPercentage }) => (
        <div className="relative">
          <MyText variant="paragraph-sm" textClass="capitalize">
            {generateMeterFair(fairPercentage)}
          </MyText>
          <div
            className="text-white text-[10px]"
            style={{ marginLeft: `${(fairPercentage + 100) / 2}%` }}
          >
            ▼
          </div>
          <div className="bg-gradient-to-r from-[#F8A9C3] via-[#FFE398] to-[#8DE4C7] h-2 w-full rounded-md" />
        </div>
      ),
      search: {
        placeholder: "abc",
        onFilter: (q, { fairPercentage }) =>
          generateMeterFair(fairPercentage).includes(q.toLocaleLowerCase()),
      },
      minWidth: "224px",
    },
    {
      label: "Fair Value (Analysis Target)",
      renderCell: ({ fair, fairPercentage }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">Rp {formatNumber(fair)}</MyText>
          <MyText
            variant="paragraph-sm"
            color={getColorForValue(fairPercentage)}
          >
            {formatSymbolPercentage(fairPercentage)}
          </MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("fairPercentage"),
      },
      minWidth: "224px",
    },
  ],
};

export const tableRisk: Table<Dummy> = {
  title: "Risk",
  column: [
    {
      label: "Beta (5 Year)",
      renderCell: ({ beta5Year }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(beta5Year)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("beta5Year"),
      },
    },
    {
      label: "Cash /  Total Cap",
      renderCell: ({ cashPerTotalCap }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">
            {formatNumber(cashPerTotalCap)}%
          </MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("cashPerTotalCap"),
      },
    },
    {
      label: "Total Debt / Total Cap",
      renderCell: ({ debtPerCap }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(debtPerCap)}%</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("debtPerCap"),
      },
    },
    {
      label: "Current Ratio",
      renderCell: ({ currentRatio }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(currentRatio)}x</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("currentRatio"),
      },
    },
    {
      label: "Altman Z-Score",
      renderCell: ({ zScore }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(zScore)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("zScore"),
      },
    },
  ],
};

export const tableEfficiency: Table<Dummy> = {
  title: "Efficiency",
  column: [
    {
      label: "Gross Profit",
      renderCell: ({ grossProfit }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(grossProfit)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("grossProfit"),
      },
    },
    {
      label: "Oper. Inc. Margin",
      renderCell: ({ operMargin }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(operMargin)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("operMargin"),
      },
    },
    {
      label: "Pre-tax Inc. Margin",
      renderCell: ({ taxMargin }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(taxMargin)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("taxMargin"),
      },
    },
    {
      label: "RO Common Equity",
      renderCell: ({ roCommonEquity }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(roCommonEquity)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("roCommonEquity"),
      },
    },
    {
      label: "RO Assets",
      renderCell: ({ roAsset }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(roAsset)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("roAsset"),
      },
    },
    {
      label: "RO Invested Cap.",
      renderCell: ({ roInvestedCap }) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(roInvestedCap)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("roInvestedCap"),
      },
    },
  ],
};
