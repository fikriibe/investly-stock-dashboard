import { MyText } from "@components/atoms";
import { Column } from "@components/organisms/MyStockCompare/components/compare-table";
import { StockType } from "@infra/services/stock/type";
import { getColorForValue } from "@utils/color";
import { formatNumber, formatSymbolPercentage } from "@utils/string";

type Code = {
  id: string;
  code: string;
  name: string;
};

export type ColumnItemValue = Code & {
  [K in string]: number;
};

export type Table<T> = {
  id: string;
  title: string;
  column: Column<T>[];
  matrix?: StockType.Matrix[];
};

export type MetricModalHandler = {
  show: () => void;
};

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

function formatDisplayText(value: number, unit: string) {
  switch (unit) {
    case "Percentage":
      return formatSymbolPercentage(value);
    case "Amount":
      return `Rp ${formatNumber(value)}`;
    case "Day":
      return `${value} hari`;
    case "X":
      return `${formatNumber(value)}x`;
    default:
      return value;

  }
}

export function renderColumn(item: StockType.Matrix) {
  return {
    label: item.label,
    renderCell: (data: ColumnItemValue) => (
      <div className="flex items-center justify-between">
        <MyText variant="paragraph-md">{formatDisplayText(data[item.code], item.unit)}</MyText>
      </div>
    ),
    search: {
      placeholder: "> #",
      onFilter: filterByNum(item.code),
    },
  };
}

export const tableMarketView: Table<ColumnItemValue> = {
  id: "market_view",
  title: "Market View",
  column: [
    {
      label: "Price",
      renderCell: ({}) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">Rp {formatNumber(0)}</MyText>
          <MyText variant="paragraph-sm" color={getColorForValue(0)}>
            {formatSymbolPercentage(0)}
          </MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("altmanZScore"),
      },
      minWidth: "224px",
    },
    {
      label: "Fair Value",
      renderCell: ({}) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">Rp {formatNumber(0)}</MyText>
          <MyText variant="paragraph-sm" color={getColorForValue(0)}>
            {formatSymbolPercentage(0)}
          </MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("altmanZScore"),
      },
      minWidth: "224px",
    },
    {
      label: "Fair Value Label",
      renderCell: ({}) => (
        <div className="relative">
          <MyText variant="paragraph-sm" textClass="capitalize">
            {generateMeterFair(0)}
          </MyText>
          <div
            className="text-white text-[10px]"
            style={{ marginLeft: `${(0 + 100) / 2}%` }}
          >
            ▼
          </div>
          <div className="bg-gradient-to-r from-[#F8A9C3] via-[#FFE398] to-[#8DE4C7] h-2 w-full rounded-md" />
        </div>
      ),
      search: {
        placeholder: "abc",
        onFilter: (q, {}) =>
          generateMeterFair(0).includes(q.toLocaleLowerCase()),
      },
      minWidth: "224px",
    },
    {
      label: "Fair Value (Analysis Target)",
      renderCell: ({}) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">Rp {formatNumber(0)}</MyText>
          <MyText variant="paragraph-sm" color={getColorForValue(0)}>
            {formatSymbolPercentage(0)}
          </MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("avgEBITMargin5y"),
      },
      minWidth: "224px",
    },
  ],
};

export const tableRisk: Table<ColumnItemValue> = {
  id: "Risk",
  title: "Risk",
  column: [
    {
      label: "Beta (5 Year)",
      renderCell: ({}) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(0)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("altmanZScore"),
      },
    },
    {
      label: "Cash /  Total Cap",
      renderCell: ({}) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(0)}%</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("avgEBITMargin5y"),
      },
    },
    {
      label: "Total Debt / Total Cap",
      renderCell: ({}) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(0)}%</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("avgEBITMargin5y"),
      },
    },
    {
      label: "Current Ratio",
      renderCell: ({}) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(0)}x</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("avgReturnOnAssets5y"),
      },
    },
    {
      label: "Altman Z-Score",
      renderCell: ({}) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(0)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("avgEBITMargin5y"),
      },
    },
  ],
};

export const tableEfficiency: Table<ColumnItemValue> = {
  id: "effifiency",
  title: "Efficiency",
  column: [
    {
      label: "Gross Profit",
      renderCell: ({}) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(0)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("avgEBITMargin5y"),
      },
    },
    {
      label: "Oper. Inc. Margin",
      renderCell: ({}) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(0)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("avgEBITMargin5y"),
      },
    },
    {
      label: "Pre-tax Inc. Margin",
      renderCell: ({}) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(0)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("avgOperatingIncomeMargin5y"),
      },
    },
    {
      label: "RO Common Equity",
      renderCell: ({}) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(0)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("avgOperatingIncomeMargin5y"),
      },
    },
    {
      label: "RO Assets",
      renderCell: ({}) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(0)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("basicEPSGrowth"),
      },
    },
    {
      label: "RO Invested Cap.",
      renderCell: ({}) => (
        <div className="flex items-center justify-between">
          <MyText variant="paragraph-md">{formatNumber(0)}</MyText>
        </div>
      ),
      search: {
        placeholder: "> #",
        onFilter: filterByNum("beneishMScore"),
      },
    },
  ],
};
