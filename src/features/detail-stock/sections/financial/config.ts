import { StockType } from "@infra/services/stock/type";
import { TextVariant } from "@type/general";
import { formatNumberShort } from "@utils/string";

export type FinancialAssetTableRow = {
  period?: string;
  variant?: TextVariant;
  formatter?: (num: number) => string;
  selector?: (
    item: StockType.FinancialAsset.Item
  ) => number | string | undefined;
};

type Data = StockType.FinancialAsset.Item[];

const rowIncomeStatement: FinancialAssetTableRow[] = [
  {
    period: "Revenue",
    selector: (item) => item.income_statement?.revenue,
  },
  {
    period: "Other Revenue",
    selector: (item) => item.income_statement?.cost_of_revenue,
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
    period: "Operating Expense., Total",
    selector: (item) => item.income_statement?.operating_expense,
    variant: "heading-sm",
  },
  {},
  {
    period: "Operating Income",
    selector: (item) => item.income_statement?.operating_income,
    variant: "heading-sm",
  },
  {
    period: "Interest Expense",
    selector: (item) => item.income_statement?.interest_expense,
  },
  {
    period: "Interest Income",
    selector: (item) => item.income_statement?.interest_income,
  },
  {
    period: "Net Income Exp.",
    selector: () => "-",
  },
  {},
  {
    period: "Currency Exchange (Gains) Loss",
    selector: () => "-",
  },
  {
    period: "Other Non-Operating Exp. (Inc)",
    selector: () => "-",
  },
  {
    period: "EBT Excl. Unusual Items",
    selector: () => "-",
    variant: "heading-sm",
  },
  {},
  {
    period: "Income Tax Expense",
    selector: (item) => item.income_statement?.income_tax_expense,
  },
  {
    period: "Earnings from Cont. Ops.",
    selector: () => "-",
    variant: "heading-sm",
  },
  {},
  {
    period: "Extraord. Item & Account. Change",
    selector: () => "-",
  },
  {
    period: "Minority Int. in Earnings",
    selector: () => "-",
  },
  {
    period: "Net Income",
    selector: (item) => item.income_statement?.net_income,
    variant: "heading-sm",
  },
  {},
  {
    period: "Pref. Dividends",
    selector: (item) => item.income_statement?.revenue,
  },
  {
    period: "Other Adj",
    selector: (item) => item.income_statement?.revenue,
  },
  {},
  {
    period: "NI to Common Incl Extra Items",
    selector: (item) => item.income_statement?.revenue,
    variant: "heading-sm",
  },
  {
    period: "Abnormal Losses (Gains)",
    selector: (item) => item.income_statement?.revenue,
  },
  {
    period: "Tax Effect on Abnormal Items",
    selector: (item) => item.income_statement?.revenue,
  },
  {
    period: "NI to Common Excl. Extra Items",
    selector: (item) => item.income_statement?.revenue,
    variant: "heading-sm",
  },
  {},
  {
    period: "Per Share Items",
    selector: (item) => item.income_statement?.revenue,
    variant: "heading-sm",
  },
  {
    period: "Basic EPS",
    selector: (item) => item.income_statement?.eps,
  },
  {
    period: "Basic EPS Excl. Extra Items",
    selector: () => "-",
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
    period: "Diluted EPS Excl. Extra Items",
    selector: () => "-",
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
    selector: (item) => item.ratio?.payout_ratio,
  },
  {},
  {
    period: "Supplemental Items",
    variant: "heading-sm",
    selector: (item) => "-",
  },
  {
    period: "Effective Tax Rate %",
    selector: (item) => "-",
  },
];

const rowBalance: FinancialAssetTableRow[] = [
  {
    period: "Cash And Equivalents",
    selector: (item) => item.balance_sheet?.cash_and_cash_equivalent,
  },
  {
    period: "Short Term Investments",
    selector: (item) => item.balance_sheet?.short_term_nvestment,
  },
  {
    period: "Total Cash & ST Investments",
    selector: () => "-",
    variant: "heading-sm",
  },
  {
    period: "Director",
    selector: () => "-",
  },
  {
    period: "Total Receivables",
    selector: () => "-",
    variant: "heading-sm",
  },
  {},
  {
    period: "Inventories",
    selector: (item) => item.balance_sheet?.inventory,
  },
  {
    period: "Prepaid Exp.",
    selector: (item) => "-",
  },
  {
    period: "Restricted Cash",
    selector: (item) => "-",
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
    period: "Deferred Charges, LT",
    selector: (item) => "-",
  },
  {
    period: "Other Long-Term Assets",
    selector: (item) => "-",
  },
  {
    period: "Total Assets",
    selector: (item) => item.balance_sheet?.total_asset,
    variant: "heading-sm",
  },
  {},
  {
    period: "Liabilities",
    variant: "heading-sm",
  },
  {
    period: "Accrued Exp.",
    selector: () => "-",
  },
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
    period: "Unearned Revenue, Non-Current",
    selector: () => "-",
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
    period: "Pref. Stock, Non-Redeem",
    selector: () => "-",
  },
  {
    period: "Total Pref. Equity",
    selector: () => "-",
    variant: "heading-sm",
  },
  {},
  {
    period: "Minority Interest",
    selector: () => "-",
  },
  {
    period: "Common Stock",
    selector: (item) => item.balance_sheet?.common_stock,
  },
  {
    period: "Additional Paid In Capital",
    selector: () => "-",
  },
  {
    period: "Retained Earnings",
    selector: (item) => item.balance_sheet?.retained_earnings,
  },
  {
    period: "Treasury Stock",
    selector: () => "-",
  },
  {
    period: "Comprehensive Inc. and Other",
    selector: () => "-",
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
    period: "Supplemental Items",
    variant: "heading-sm",
  },
  {
    period: "Total Shares Out. on Filing Date",
    selector: () => "-",
  },
  {
    period: "Total Shares Out. on Balance Sheet Date",
    selector: () => "-",
  },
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
  {
    period: "Total Minority Interest",
    selector: () => "-",
  },
  {
    period: "Inventory Method",
    selector: () => "-",
  },
  {
    period: "Raw Materials in Inventory",
    selector: () => "-",
  },
  {
    period: "Work in Progress Inventory",
    selector: () => "-",
  },
  {
    period: "Finished Goods Inventory",
    selector: () => "-",
  },
  {
    period: "Other Inventory Accounts",
    selector: () => "-",
  },
  {
    period: "Accum. Allowance for Doubtful Accts",
    selector: () => "-",
  },
  {
    period: "Full Time Employees",
    selector: () => "-",
  },
];

const rowCashFlow: FinancialAssetTableRow[] = [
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
    period: "Changes in Non-Cash Capital",
    selector: (item) => "-",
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
    period: "Sale of Property, Plant, and Equipment",
    selector: (item) => "-",
  },
  {
    period: "Cash Acquisitions", //pending
    selector: (item) => "-",
  },
  {
    period: "Proceeds from Investment",
    selector: (item) => "-",
  },
  {
    period: "Divestitures",
    selector: (item) => "-",
  },
  {
    period: "Invest. in Marketable & Equity Securt.",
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
    period: "Net Short Term Debt Issued/Repaid",
    selector: (item) => "-",
  },
  {
    period: "Long-Term Debt Issued",
    selector: (item) => "-",
  },
  {
    period: "Long-Term Debt Repaid",
    selector: (item) => "-",
  },
  {
    period: "Total Debt Issued/Repaid",
    selector: (item) => "-",
    variant: "heading-sm",
  },
  {},
  {
    period: "Pref. Dividends Paid",
    selector: (item) => "-",
  },
  {
    period: "Total Dividends Paid",
    selector: (item) => item.cash_flow?.dividends_paid,
    variant: "heading-sm",
  },
  {},

  {
    period: "Increase in CapItal Stocks",
    selector: (item) => "-",
  },
  {
    period: "Decrease in Capital Stocks",
    selector: (item) => "-",
  },
  {
    period: "Special Dividend Paid",
    selector: (item) => "-",
  },
  {
    period: "Incr(Decr) in Deposits",
    selector: (item) => "-",
  },
  {
    period: "Incr(Decr) Insurance Reserves",
    selector: (item) => "-",
  },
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
  {},
  {
    period: "Supplemental Items",
    variant: "heading-sm",
  },
  {
    period: "Cash Interest Paid",
    selector: (item) => "-",
  },
  {
    period: "Cash Taxes Paid",
    selector: (item) => "-",
  },
  {
    period: "Free Cash Flow",
    selector: (item) => "-",
  },
  {
    period: "Change in Net Working Capital",
    selector: (item) => "-",
  },
];

const rowRatio: FinancialAssetTableRow[] = [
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

function getRow(row: FinancialAssetTableRow[]) {
  return function generate(data: Data) {
    return row.map(
      ({ selector, formatter = formatNumberShort, ...item }, id) => {
        if (!selector) {
          return { ...item, id: String(id) };
        }
        return {
          ...item,
          id: String(id),
          ...Object.values(data).reduce((acc, item) => {
            const val = selector(item);
            return {
              ...acc,
              [item.date]:
                typeof val === "number" ? `Rp${formatter(val)}` : val,
            };
          }, {}),
        };
      }
    );
  };
}

export const financialAssetConfig = {
  getRowIncome: getRow(rowIncomeStatement),
  getRowBalance: getRow(rowBalance),
  getRowCashFlow: getRow(rowCashFlow),
  getRowRatio: getRow(rowRatio),
};
