import { MyText } from "@components/atoms";
import { Column } from "@components/organisms/MyStockCompare/components/compare-table";
import { StockType } from "@infra/services/stock/type";
import { getColorForValue } from "@utils/color";
import { formatNumber, formatSymbolPercentage } from "@utils/string";

export type KeyMatrix =
  | "cashAmountOfLastDividend"
  | "cashAmountOfLastDividendSplitAdj"
  | "dividendGrowth1y"
  | "avgCapitalExpendituresMargin5y"
  | "avgEBITMargin5y"
  | "avgEBITMargin5y"
  | "avgGrossProfitMargin5y"
  | "avgGrossProfitMargin5y"
  | "avgOperatingIncomeMargin5y"
  | "avgReturnOnAssets5y"
  | "avgReturnOnCommonEquity5y"
  | "avgReturnOnInvestedCapital5y"
  | "capitalExpendituresMargin"
  | "cashReturnOnInvestedCapital"
  | "costOfGoodsSoldMargin"
  | "daysPayablesOutstanding"
  | "daysSalesOutstanding"
  | "depreciation&AmortizationMargin"
  | "ebitMargin"
  | "ebitdaMargin"
  | "effectiveTaxRate"
  | "fundsFromOperationsMargin"
  | "incomeTaxExpenseMargin"
  | "interestExpenseMargin"
  | "minorityInterestInEarningsMargin"
  | "netIncomeToCommonMargin"
  | "netIncomeToStockholdersMargin"
  | "netWorkingCapitalMargin"
  | "operatingCashFlowMargin"
  | "payoutRatio"
  | "piotroskiScore"
  | "preTaxIncomeMargin"
  | "preferredDividendsPaidMargin"
  | "researchAndDevelopmentMargin"
  | "roc"
  | "returnOnEquity"
  | "returnOnAsset"
  | "returnOnInvestedCapital"
  | "sellingGeneralAndAdminMargin"
  | "bookValueShare"
  | "bookValuePerShare"
  | "changeInNetWorkingCapital"
  | "depreciation&Amortization"
  | "netWorkingCapital"
  | "tangibleBookValuePerShare"
  | "basicEPSGrowth"
  | "capitalExpendituresGrowth1y"
  | "costOfGoodsSoldGrowth1y"
  | "depreciation&AmortizationGrowth"
  | "dilutedEPSGrowth"
  | "ebitGrowth1y"
  | "ebitdaGrowth"
  | "grossProfitGrowth"
  | "roeDuPont"
  | "sellingGeneralAndAdminGrowth"
  | "altmanZScore"
  | "beneishMScore"
  | "cashFlowToLiabilities"
  | "equityTotalAssets"
  | "cashAndSTInvestmentsTotalAssets"
  | "totalDebtTotalAssets"
  | "netDebtEquity";

type Code = {
  id: string;
  code: string;
  name: string;
};

export type ColumnItemValue = Code & {
  [K in KeyMatrix]: number;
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

export function renderColumn(item: StockType.Matrix) {
  return {
    label: item.label,
    renderCell: (data: any) => (
      <div className="flex items-center justify-between">
        <MyText variant="paragraph-md">{data[item.code]}</MyText>
      </div>
    ),
    search: {
      placeholder: "> #",
      onFilter: () => true,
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
