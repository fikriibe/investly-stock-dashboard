import { MyTableColumn } from "@components/molecules/table";
import { StockType } from "@infra/services/stock/type";
import { TextVariant } from "@type/general";
import { formatNumber } from "@utils/string";

//#region type

type RowBase = {
  period?: string;
  variant?: TextVariant;
  chartType?: "column" | "line";
  formatter?: (val: number) => string;
};

type Data = StockType.FinancialAsset.Item[];

export type TableName = "income" | "balance" | "cashflow" | "ratio";

export const EnumTab: { [key: number]: string } = {
  0: "income",
  1: "balance",
  2: "cashflow",
  3: "ratio",
};

export interface FinancialAssetTableRowTemplate extends RowBase {
  selector?: (
    item: StockType.FinancialAsset.Item
  ) => number | string | undefined;
}

export interface FinancialAssetTableRow extends FinancialAssetTableRowTemplate {
  id: string;
  isCanSelect: boolean;
  data?: Record<string, number | string | undefined>;
  color?: string;
}

interface FinancialAssetRowSuggestion {
  label: string;
  id: string;
  table: TableName;
}
//#endregion

//NOTE:
//Revenue growth: penjualan bersih 2 / penjualan bersih 1 - 1

//#region template table
const rowIncomeStatement: FinancialAssetTableRowTemplate[] = [
  {
    //Revenue: penjualan bersih
    period: "Revenue",
    selector: (item) => item.income_statement?.revenue,
    variant: "heading-sm",
  },
  {
    //Cost of Revenue: Beban pokok penjualan : NEW
    period: "Cost of Revenue",
    selector: (item) => item.income_statement?.cost_of_revenue,
  },
  {
    //NOTE: Gross Profit masih kosong
    period: "Gross Profit",
    variant: "heading-sm",
    selector: (item) => item.income_statement?.gross_profit,
  },
  {},
  // accordion start
  {
    period: "Total Operating Expenses",
    selector: (item) => item.income_statement?.operating_expense,
    variant: "heading-sm",
  },
  // accordion body
  {
    period: "Selling Expense",
    selector: (item) => item.income_statement?.selling_and_marketing_expense,
  },
  {
    period: "General & Admin. Expense",
    selector: (item) =>
      item.income_statement?.general_and_administrative_expense,
  },
  {
    period: "R & D Exp.",
    selector: (item) => item.income_statement?.research_and_development_expense,
  },
  {
    period: "Other Expense",
    selector: (item) => item.income_statement?.other_expense,
  },
  // accordion start

  {},
  {
    //LABA USAHA: Operating income belum sama dengan rumus x = gross profit - operation expense
    period: "Operating Income",
    selector: (item) => item.income_statement?.operating_income,
    variant: "heading-sm",
  },
  {
    period: "Interest Income",
    selector: (item) => item.income_statement?.interest_income,
  },
  {
    period: "Interest Expense",
    selector: (item) => item.income_statement?.interest_expense,
  },
  {},
  {
    period: "Income Before Tax",
    selector: (item) => item.income_statement?.income_before_tax,
  },
  {
    period: "Income Tax Expense",
    selector: (item) => item.income_statement?.income_tax_expense,
  },
  {},
  {
    period: "Net Income",
    selector: (item) => item.income_statement?.net_income,
    variant: "heading-sm",
  },
  {},
  {
    period: "Basic EPS",
    selector: (item) => item.income_statement?.eps,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {
    period: "Diluted EPS",
    selector: (item) => item.income_statement?.eps_diluted,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {
    period: "Weighted Avg. Basic Shares Out.",
    selector: (item) => item.income_statement?.weighted_average_shs_out,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {},
  {
    period: "Dividends per Share",
    selector: (item) => item.ratio?.dividend_yield,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {
    period: "Payout Ratio %",
    selector: (item) => item.ratio?.payout_ratio,
    formatter: (val) =>
      typeof val === "number" ? `${formatNumber(val)}%` : "",
    chartType: "line",
  },
];

const rowBalance: FinancialAssetTableRowTemplate[] = [
  {
    period: "Cash And Equivalents",
    selector: (item) => item.balance_sheet?.cash_and_cash_equivalent,
  },
  {
    period: "Short Term Investments",
    selector: (item) => item.balance_sheet?.short_term_nvestment,
  },
  {
    period: "Inventories",
    selector: (item) => item.balance_sheet?.inventory,
  },
  {
    period: "Other Current Assets",
    selector: (item) => item.balance_sheet?.other_current_asset,
  },
  {
    period: "Total Current Assets",
    selector: (item) => item.balance_sheet?.total_current_asset,
    variant: "heading-sm",
  },
  {},
  {
    period: "Net Property, Plant & Equipment",
    selector: (item) => item.balance_sheet?.property_plant_equipment_net,
    variant: "heading-sm",
  },
  {},
  {
    period: "Long-term Investments",
    selector: (item) => item.balance_sheet?.long_term_investment,
  },
  {
    period: "Total Assets",
    selector: (item) => item.balance_sheet?.total_asset,
    variant: "heading-sm",
  },
  {},
  {
    period: "Accounts Payable",
    selector: (item) => item.balance_sheet?.account_payables,
  },
  {
    period: "Curr. Income Taxes Payable",
    selector: (item) => item.balance_sheet?.tax_payables,
  },
  {
    period: "Other Current Liabilities",
    selector: (item) => item.balance_sheet?.other_current_liabilities,
  },
  {
    period: "Total Current Liabilities",
    selector: (item) => item.balance_sheet?.total_current_liabilities,
    variant: "heading-sm",
  },
  {},
  {
    period: "Long-Term Debt",
    selector: (item) => item.balance_sheet?.long_term_debt,
  },
  {
    period: "Other Non-Current Liabilities",
    selector: (item) => item.balance_sheet?.other_non_current_liabilities,
  },
  {
    period: "Total Liabilities",
    selector: (item) => item.balance_sheet?.total_liabilities,
    variant: "heading-sm",
  },
  {},
  {
    period: "Common Stock",
    selector: (item) => item.balance_sheet?.common_stock,
  },
  {
    period: "Retained Earnings",
    selector: (item) => item.balance_sheet?.retained_earnings,
  },
  {
    period: "Total Equity",
    selector: (item) => item.balance_sheet?.total_equity,
    variant: "heading-sm",
  },
  {},
  {
    period: "Total Liabilities And Equity",
    selector: (item) =>
      item.balance_sheet?.total_liabilities_and_stockholders_equity,
    variant: "heading-sm",
  },
  {},
  {
    period: "Book Value/Share",
    selector: (item) => item.key_metric.book_value_per_share,
  },
  {},
  {
    period: "Total Debt",
    selector: (item) => item.balance_sheet?.total_debt,
  },
  {
    period: "Net Debt",
    selector: (item) => item.balance_sheet?.net_debt,
  },
];

const rowCashFlow: FinancialAssetTableRowTemplate[] = [
  {
    period: "Net Income",
    selector: (item) => item.cash_flow?.net_income,
    variant: "heading-sm",
  },
  {
    period: "Depreciation & Amort., Total",
    selector: (item) => item.cash_flow?.depreciation_and_amortization,
    variant: "heading-sm",
  },
  {
    period: "Other Non-Cash Adj",
    selector: (item) => item.cash_flow?.other_non_cash_item,
  },
  {
    period: "Cash from Ops.", // pending
    selector: (item) =>
      item.cash_flow?.net_cash_provided_by_operating_activities,
    variant: "heading-sm",
  },
  {},
  {
    period: "Capital Expenditure",
    selector: (item) => item.cash_flow?.capital_expenditure,
  },
  {
    period: "Cash Acquisitions", //pending
    selector: (item) => item.cash_flow?.acquisitions_net,
  },
  {
    period: "Other Investing Activities",
    selector: (item) => item.cash_flow?.other_investing_activites,
  },
  {
    period: "Cash from Investing",
    selector: (item) => item.cash_flow?.net_cash_used_for_investing_activites,
    variant: "heading-sm",
  },
  {},
  {
    period: "Total Dividends Paid",
    selector: (item) => item.cash_flow?.dividends_paid,
    variant: "heading-sm",
  },
  {},
  {
    period: "Other Financing Activities",
    selector: (item) => item.cash_flow?.other_financing_activites,
  },
  {
    period: "Cash from Financing",
    selector: (item) =>
      item.cash_flow?.net_cash_used_provided_by_financing_activities,
    variant: "heading-sm",
  },
  {},
  {
    period: "Net Change in Cash",
    selector: (item) => item.cash_flow?.net_change_in_cash,
    variant: "heading-sm",
  },
];

const rowRatio: FinancialAssetTableRowTemplate[] = [
  {
    period: "Profitability",
    variant: "heading-sm",
  },
  {
    period: "Return on Assets",
    selector: (item) => item.ratio?.return_on_asset,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {
    period: "Return on Capital",
    selector: (item) => item.ratio?.return_on_capital_employed,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {
    period: "Return on Equity",
    selector: (item) => item.ratio?.return_on_equity,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {},
  {
    period: "Asset Turnover",
    variant: "heading-sm",
  },
  {
    period: "Total Asset Turnover",
    selector: (item) => item?.ratio?.asset_turnover,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {
    period: "Fixed Asset Turnover",
    selector: (item) => item?.ratio?.fixed_asset_turnover,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {
    period: "Account Receivable Turnover",
    selector: (item) => item?.ratio?.receivables_turnover,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {
    period: "Inventory Turnover",
    selector: (item) => item?.ratio?.inventory_turnover,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {},
  {
    period: "Short Term Liquidity",
    variant: "heading-sm",
  },
  {
    period: "Current Ratio",
    selector: (item) => item?.ratio?.current_ratio,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {
    period: "Quick Ratio",
    selector: (item) => item?.ratio?.quick_ratio,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {
    period: "Avg. Days Sales Out",
    selector: (item) => item?.ratio?.days_of_sales_outstanding,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {
    period: "Avg. Days Inventory Out",
    selector: (item) => item?.ratio?.days_of_inventory_outstanding,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {
    period: "Avg. Days Payable Out",
    selector: (item) => item?.ratio?.days_of_payables_outstanding,
    formatter: (val) => `${formatNumber(val)}`,
  },
  {
    period: "Avg. Cash Conversion Cycle",
    selector: (item) => item?.ratio?.cash_conversion_cycle,
    formatter: (val) => `${formatNumber(val)}`,
  },
];
//#endregion

export const financialRowSearchSuggestion: FinancialAssetRowSuggestion[] = [
  ...getSuggestion(rowIncomeStatement, "income"),
  ...getSuggestion(rowBalance, "balance"),
  ...getSuggestion(rowCashFlow, "cashflow"),
  ...getSuggestion(rowRatio, "ratio"),
];

export const chartFinancialFilterColor: string[] = [
  "#278EB0",
  "#FF6565",
  "#68D4EF",
  "#FFB74D",
  "#9575CD",
  "#FFF176",
  "#4DB6AC",
  "#AED581",
  "#4DD0E1",
  "#5D94EC",
];

function getSuggestion(
  row: FinancialAssetTableRowTemplate[],
  table: TableName
): FinancialAssetRowSuggestion[] {
  return row
    .map((item, index) => ({
      label: item?.period ?? "",
      id: !!item.selector ? String(index) : "",
      table,
    }))
    .filter((item) => !!item.id);
}

function getRow(
  row: FinancialAssetTableRowTemplate[],
  data: Data
): FinancialAssetTableRow[] {
  return row.map(({ selector, ...item }, index) => {
    if (!selector) {
      return { ...item, isCanSelect: false, id: `null-${index}` };
    }
    return {
      ...item,
      id: String(index),
      isCanSelect: true,
      data: Object.values(data).reduce((acc, item) => {
        const val = selector(item);
        return {
          ...acc,
          [item.date]: val,
        };
      }, {}),
    };
  });
}

export const getAllRow = (
  data: Data
): Record<TableName, FinancialAssetTableRow[]> => {
  return {
    income: getRow(rowIncomeStatement, data),
    balance: getRow(rowBalance, data),
    cashflow: getRow(rowCashFlow, data),
    ratio: getRow(rowRatio, data),
  };
};

export const getExportData = (
  columns: MyTableColumn[],
  rowTable?: FinancialAssetTableRow[]
): (string | number | undefined)[][] => {
  if (!!columns.length && !!rowTable?.length) {
    return [
      [...columns?.map((item) => item?.label)],
      ...rowTable?.map((item) => [
        item?.period,
        ...Object.values(item?.data ?? {}),
      ]),
    ];
  }
  return [];
};

//NOTES FEEDBACK:
//1. TAMPILAN DATA MUNGKIN BISA ACCORDION
//2. FONTNYA KECIL DAN THIN
