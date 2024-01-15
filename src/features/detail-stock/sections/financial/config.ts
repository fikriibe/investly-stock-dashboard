import { StockType } from "@infra/services/stock/type";
import { TextVariant } from "@type/general";
import { formatNumberShort, formatNumber } from "@utils/string";

//#region type
type RowBase = {
  period?: string;
  variant?: TextVariant;
  chartType?: Highcharts.SeriesOptionsType["type"];
};

type Data = StockType.FinancialAsset.Item[];

export interface FinancialAssetTableRow extends RowBase {
  id: string;
  isCanSelect: boolean;
}

export interface FinancialAssetTableRowTemplate extends RowBase {
  selector?: (
    item: StockType.FinancialAsset.Item
  ) => number | string | undefined;
}
//#endregion

//#region template table
const rowIncomeStatement: FinancialAssetTableRowTemplate[] = [
  {
    period: "Revenue",
    selector: (item) => item.income_statement?.revenue,
  },
  {
    period: "Total Revenue",
    selector: (item) => item.income_statement?.revenue,
    variant: "heading-sm",
  },
  {},
  {
    period: "Cost of Goods Sold",
    selector: () => "-",
  },
  {
    period: "Gross Profit",
    variant: "heading-sm",
    selector: (item) => item.income_statement?.gross_profit,
  },
  {},
  {
    period: "Selling General & Admin Exp.",
    selector: (item) =>
      item.income_statement?.selling_general_and_administrative_expense,
  },
  {
    period: "R & D Exp.",
    selector: (item) => item.income_statement?.research_and_development_expense,
  },
  {
    period: "Depreciation & Amort",
    selector: (item) => item.income_statement?.depreciation_and_amortization,
  },
  {
    period: "Other Operating Expense/(Income)",
    selector: () => "-",
  },
  {
    period: "Total Operating Expenses",
    selector: (item) => item.income_statement?.operating_expense,
    variant: "heading-sm",
  },
  {},
  {
    period: "Operating Income",
    selector: (item) => item.income_statement?.operating_income,
    variant: "heading-sm",
  },
  {},
  {
    period: "Interest Expense",
    selector: (item) => item.income_statement?.interest_expense,
  },
  {},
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
  },
  {
    period: "Weighted Avg. Basic Shares Out.",
    selector: (item) => item.income_statement?.weighted_average_shs_out,
  },
  {},
  {
    period: "Diluted EPS",
    selector: (item) => item.income_statement?.eps_diluted,
  },
  {
    period: "Weighted Avg. Diluted Shares Out.",
    selector: (item) => item.income_statement?.weighted_average_shs_out_dil,
  },
  {},
  {
    period: "Dividends per Share",
    selector: (item) => item.ratio?.dividend_yield,
  },
  {
    period: "Payout Ratio %",
    selector: (item) => `${formatNumber(item.ratio?.payout_ratio)}%`,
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
  {},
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
    period: "Book Value/Share", //pending
    selector: () => "-",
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
    selector: (item) => "-",
    variant: "heading-sm",
  },
  {},
  {
    period: "Capital Expenditure",
    selector: (item) => item.cash_flow?.capital_expenditure,
  },
  {
    period: "Cash Acquisitions", //pending
    selector: (item) => "-",
  },
  {
    period: "Other Investing Activities",
    selector: (item) => item.cash_flow?.other_investing_activites,
  },
  {
    period: "Cash from Investing",
    selector: (item) => "-",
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
    selector: (item) => "-",
    variant: "heading-sm",
  },
  {},
  {
    period: "Net Change in Cash",
    selector: (item) => item.cash_flow?.net_change_in_cash,
    variant: "heading-sm",
  },
];

// TODO: check row
const rowRatio: FinancialAssetTableRowTemplate[] = [
  {
    period: "Change in Net Working Capital",
    variant: "heading-sm",
  },
  {
    period: "Return on Assets",
    selector: (item) => "-",
  },
  {
    period: "Return on Capital",
    selector: (item) => "-",
  },
  {
    period: "Return on Equity",
    selector: (item) => "-",
  },
  {},
  {
    period: "Margin Analysis",
    variant: "heading-sm",
  },
  {
    period: "Gross Margin",
    selector: (item) => "-",
  },
  {
    period: "SG&A Margin",
    selector: (item) => "-",
  },
  {
    period: "EBITDA Margin",
    selector: (item) => "-",
  },
  {
    period: "EBIT Margin",
    selector: (item) => "-",
  },
  {
    period: "Earnings from Cont. Ops Margin",
    selector: (item) => "-",
  },
  {
    period: "Net Income Margin",
    selector: (item) => "-",
  },
  {
    period: "Normalized Net Income Margin",
    selector: (item) => "-",
  },
  {
    period: "Free Cash Flow Margin",
    selector: (item) => "-",
  },
  {},
  {
    period: "Asset Turnover",
    variant: "heading-sm",
  },
  {
    period: "Total Asset Turnover",
    selector: (item) => "-",
  },
  {
    period: "Fixed Asset Turnover",
    selector: (item) => "-",
  },
  {
    period: "Accounts Receivable Turnover",
    selector: (item) => "-",
  },
  {
    period: "Inventory Turnover",
    selector: (item) => "-",
  },
  {},
  {
    period: "Short Term Liquidity",
    variant: "heading-sm",
  },
  {
    period: "Current Ratio",
    selector: (item) => "-",
  },
  {
    period: "Quick Ratio",
    selector: (item) => "-",
  },
  {
    period: "Cash from Ops. To Curr Liab",
    selector: (item) => "-",
  },
  {
    period: "Avg. Days Sales Out.",
    selector: (item) => "-",
  },
  {
    period: "Avg. Days Inventory Out.",
    selector: (item) => "-",
  },
  {
    period: "Avg. Days Payable Out.",
    selector: (item) => "-",
  },
  {
    period: "Avg. Cash Conversion Cycle",
    selector: (item) => "-",
  },
  {},
  {
    period: "Long Term Solvency",
    variant: "heading-sm",
  },
  {
    period: "Total Debt/Equity",
    selector: (item) => "-",
  },
  {
    period: "Total Debt/Capital",
    selector: (item) => "-",
  },
  {
    period: "LT Debt/Equity",
    selector: (item) => "-",
  },
  {
    period: "LT Debt/Capital",
    selector: (item) => "-",
  },
  {
    period: "Total Liabilities/Total Assets",
    selector: (item) => "-",
  },
  {},
  {
    period: "EBIT / Interest Exp.",
    selector: (item) => "-",
  },
  {
    period: "EBITDA / Interest Exp.",
    selector: (item) => "-",
  },
  {
    period: "(EBITDA-CAPEX) / Interest Exp.",
    selector: (item) => "-",
  },
  {
    period: "Total Debt/EBITDA",
    selector: (item) => "-",
  },
  {
    period: "Net Debt/EBITDA",
    selector: (item) => "-",
  },
  {},
  {
    period: "Altman Z Score",
    selector: (item) => "-",
  },
];
//#endregion

function getRow(
  row: FinancialAssetTableRowTemplate[]
): (data: Data) => FinancialAssetTableRow[] {
  return function generate(data) {
    return row.map(({ selector, period, ...item }, index) => {
      if (!selector) {
        return { ...item, period, isCanSelect: false, id: `null-${index}` };
      }
      return {
        ...item,
        id: String(index),
        period,
        isCanSelect: true,
        ...Object.values(data).reduce((acc, item) => {
          const val = selector(item);
          return {
            ...acc,
            [item.date]:
              typeof val === "number" ? `${formatNumberShort(val)}` : val,
          };
        }, {}),
      };
    });
  };
}

export const financialAssetConfig = {
  getRowIncome: getRow(rowIncomeStatement),
  getRowBalance: getRow(rowBalance),
  getRowCashFlow: getRow(rowCashFlow),
  getRowRatio: getRow(rowRatio),
};
