import { MyTableColumn } from "@components/molecules/table";
import { StockType } from "@infra/services/stock/type";
import { TextVariant } from "@type/general";

//#region type

type RowBase = {
  period?: string;
  variant?: TextVariant;
  chartType?: "column" | "line";
  formatter?: (val: number) => string;
};

type Data = StockType.FinancialV2.Item[];

export type TableName = "income" | "balance" | "cashflow" | "ratio";

export const EnumTab: { [key: number]: string } = {
  0: "income",
  1: "balance",
  2: "cashflow",
  3: "ratio",
};

export interface FinancialAssetTableRowTemplate extends RowBase {
  selector?: (item: StockType.FinancialV2.Item) => number | string | undefined;
  textIndent?: boolean;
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

//#region template table
export const rowIncomeStatement: FinancialAssetTableRowTemplate[] = [
  {
    period: "Revenue",
    selector: (item) => item.income_statement?.sales_and_revenue,
    variant: "heading-sm",
  },
  {
    period: "Cost of goods sold",
    selector: (item) => item.income_statement?.cost_of_goods_sold,
  },
  // -->
  {
    period: "Production Cost",
    selector: (item) => item.income_statement?.production_cost,
    textIndent: true,
  },
  {
    period: "Variable Cost",
    selector: (item) => item.income_statement?.variable_cost,
    textIndent: true,
  },
  //  ====
  {
    period: "Gross profit",
    selector: (item) => item.income_statement?.gross_profit,
    variant: "heading-sm",
  },
  {
    period: "Operating expense (excl.COGS)",
    selector: (item) => item.income_statement?.operating_expense_excl_cogs,
    variant: "heading-sm",
  },
  {
    period: "Selling/general/administrative expense, total",
    selector: (item) =>
      item.income_statement?.selling_general_admin_expenses_total,
    variant: "heading-sm",
  },
  // -->
  {
    period: "Research & development",
    selector: (item) => item.income_statement?.research_and_development,
    textIndent: true,
  },
  {
    period: "Selling/general/administrative, other",
    selector: (item) =>
      item.income_statement?.general_and_administrative_expenses,
    textIndent: true,
  },
  // ====
  {
    period: "Other operating expense, total",
    selector: (item) => item.income_statement?.other_operating_expenses_total,
    variant: "heading-sm",
  },
  {
    period: "Operating income",
    selector: (item) => item.income_statement?.operating_income,
    variant: "heading-sm",
  },
  {
    period: "Non operating income, total",
    selector: (item) => item.income_statement?.non_operating_income_total,
    variant: "heading-sm",
  },
  // -->
  {
    period: "Interest expense, net of interest capitalized",
    selector: (item) =>
      item.income_statement?.interest_expense_net_of_interest_capitalized,
    variant: "heading-sm",
    textIndent: true,
  },
  {
    period: "Interest expense on debt",
    selector: (item) => item.income_statement?.interest_expense_on_debt,
    textIndent: true,
  },
  {
    period: "Interest capitalized",
    selector: (item) => item.income_statement?.interest_capitalized,
    textIndent: true,
  },
  {
    period: "Non-operating income, excl. interest expense",
    selector: (item) =>
      item.income_statement?.non_operating_income_excl_interest_expense,
    variant: "heading-sm",
    textIndent: true,
  },
  {
    period: "Non-operating interest income",
    selector: (item) => item.income_statement?.non_operating_interest_income,
    textIndent: true,
  },
  {
    period: "Pretax equity in earnings",
    selector: (item) => item.income_statement?.pretax_equity_in_earnings,
    textIndent: true,
  },
  {
    period: "Miscellaneous non-operating expense",
    selector: (item) =>
      item.income_statement?.miscellaneous_non_operating_expense,
    textIndent: true,
  },
  {
    period: "Unusual income/expense",
    selector: (item) => item.income_statement?.unusual_income_or_expense,
    variant: "heading-sm",
    textIndent: true,
  },
  {
    period: "Impairments",
    selector: (item) => item.income_statement?.impairments,
    textIndent: true,
  },
  {
    period: "Restructuring charge",
    selector: (item) => item.income_statement?.restructuring_charge,
    textIndent: true,
  },
  {
    period: "Legal claim expense",
    selector: (item) => item.income_statement?.legal_claim_expense,
    textIndent: true,
  },
  {
    period: "Unrealized gain/loss",
    selector: (item) => item.income_statement?.unrealized_gain_or_loss,
    textIndent: true,
  },
  {
    period: "Other exceptional, charges",
    selector: (item) => item.income_statement?.other_exceptional_charges,
    textIndent: true,
  },
  // ======
  {
    period: "Pretax income",
    selector: (item) => item.income_statement?.pretax_income,
    variant: "heading-sm",
  },
  {
    period: "Equity in earnings",
    selector: (item) => item.income_statement?.equity_in_earnings,
  },
  {
    period: "Taxes",
    selector: (item) => item.income_statement?.taxes,
    variant: "heading-sm",
  },
  // --->
  {
    period: "Income tax, current",
    selector: (item) => item.income_statement?.income_tax_current,
    textIndent: true,
  },
  {
    period: "Income tax, deferred",
    selector: (item) => item.income_statement?.income_tax_deferred,
    textIndent: true,
  },
  {
    period: "Income tax, credits",
    selector: (item) => item.income_statement?.income_tax_credits,
    textIndent: true,
  },
  // =====
  {
    period: "Non-controlling/minority interest",
    selector: (item) =>
      item.income_statement?.non_controlling_or_minority_interest,
    variant: "heading-sm",
  },
  {
    period: "After tax other income/expense",
    selector: (item) =>
      item.income_statement?.after_tax_other_income_or_expense,
  },
  {
    period: "Discounted operations",
    selector: (item) => item.income_statement?.discounted_operations,
  },
  {
    period: "Net income",
    selector: (item) => item.income_statement?.net_income,
    variant: "heading-sm",
  },
  {
    period: "Diluted adjustment",
    selector: (item) => item.income_statement?.diluted_adjustment,
  },
  {
    period: "Preferred dividends",
    selector: (item) => item.income_statement?.preferred_dividends,
  },
  {
    period: "Diluted net income to common shareholders",
    selector: (item) =>
      item.income_statement?.diluted_net_income_to_common_shareholders,
    variant: "heading-sm",
  },
  {
    period: "Basic earnings per share (basic EPS)",
    selector: (item) => item.income_statement?.basic_eps,
  },
  {
    period: "Diluted earnings per share (diluted EPS)",
    selector: (item) => item.income_statement?.diluted_eps,
  },
  {
    period: "Average basic share outstanding",
    selector: (item) => item.income_statement?.average_basic_share_outstanding,
  },
  {
    period: "Diluted shares outstanding",
    selector: (item) => item.income_statement?.diluted_shares_outstanding,
  },
  {
    period: "EBITDA",
    selector: (item) => item.income_statement?.ebitda,
    variant: "heading-sm",
  },
  {
    period: "EBIT",
    selector: (item) => item.income_statement?.ebit,
    variant: "heading-sm",
  },
  // NULL VALUE
  {
    period: "Depreciation",
    selector: (item) => item.income_statement?.depreciation ?? "-",
    variant: "heading-sm",
  },
];

export const rowBalance: FinancialAssetTableRowTemplate[] = [
  {
    period: "Cash and short term investment",
    selector: (item) => item.balance_sheet?.cash_and_short_term_investment,
    variant: "heading-sm",
  },
  // --->
  {
    period: "Cash and cash equivalents",
    selector: (item) => item.balance_sheet?.cash_and_cash_equivalents,
    textIndent: true,
  },
  {
    period: "Short term investment",
    selector: (item) => item.balance_sheet?.short_term_investments,
    textIndent: true,
  },
  // =====
  {
    period: "Trade receivables netto",
    selector: (item) => item.balance_sheet?.trade_receivables_netto,
    variant: "heading-sm",
  },
  // -->
  {
    period: "Trade receivables net",
    selector: (item) => item.balance_sheet?.trade_receivables_net,
    textIndent: true,
  },
  {
    period: "Trade receivables gross",
    selector: (item) => item.balance_sheet?.trade_receivables_gross,
    textIndent: true,
  },
  {
    period: "Impairment of account receivables",
    selector: (item) => item.balance_sheet?.impairment_of_account_receivables,
    textIndent: true,
  },
  {
    period: "Other receivables third parties",
    selector: (item) => item.balance_sheet?.other_receivables_third_parties,
    textIndent: true,
  },
  // =====
  {
    period: "Total inventory",
    selector: (item) => item.balance_sheet?.total_inventory,
    variant: "heading-sm",
  },
  // --->
  {
    period: "Inventory - finished goods",
    selector: (item) => item.balance_sheet?.inventory_finished_goods,
    textIndent: true,
  },
  {
    period: "Inventory - work in progress",
    selector: (item) => item.balance_sheet?.inventory_work_in_progress,
    textIndent: true,
  },
  {
    period: "Inventory - progress payment and other",
    selector: (item) =>
      item.balance_sheet?.inventory_progress_payment_and_other,
    textIndent: true,
  },
  {
    period: "Inventory - raw materials",
    selector: (item) => item.balance_sheet?.inventory_raw_materials,
    textIndent: true,
  },
  // ====
  {
    period: "Prepaid Expense",
    selector: (item) => item.balance_sheet?.prepaid_expense,
    variant: "heading-sm",
  },
  {
    period: "Other current asset total",
    selector: (item) => item.balance_sheet?.other_current_asset_total,
    variant: "heading-sm",
  },
  {
    period: "Total current asset",
    selector: (item) => item.balance_sheet?.total_current_assets,
    variant: "heading-sm",
  },
  {
    period: "Long term investment",
    selector: (item) => item.balance_sheet?.long_term_investment,
    variant: "heading-sm",
  },
  // --->
  {
    period: "Note receivable long term",
    selector: (item) => item.balance_sheet?.note_receivable_long_term,
    textIndent: true,
  },
  {
    period: "Investment in unconsolidated subsidiries",
    selector: (item) =>
      item.balance_sheet?.investment_in_unconsolidated_subsidiries,
    textIndent: true,
  },
  {
    period: "other investment",
    selector: (item) => item.balance_sheet?.other_investment,
    textIndent: true,
  },
  // =====
  {
    period: "Net property/plant/equipment",
    selector: (item) => item.balance_sheet?.property_plant_and_equipment_net,
    variant: "heading-sm",
  },
  // ---->
  {
    period: "Property/plant/equipment gross",
    selector: (item) => item.balance_sheet?.property_plant_and_equipment_gross,
    variant: "heading-sm",
    textIndent: true,
  },
  {
    period: "Property/plant/equipment - land and improvement",
    selector: (item) =>
      item.balance_sheet?.property_plant_and_equipment_land_and_improvement,
    textIndent: true,
  },
  {
    period: "Property/plant/equipment - buildings",
    selector: (item) =>
      item.balance_sheet?.property_plant_and_equipment_buildings,
    textIndent: true,
  },
  {
    period: "Property/plant/equipment - machinery and equipment",
    selector: (item) =>
      item.balance_sheet?.property_plant_and_equipment_machinery_and_equipment,
    textIndent: true,
  },
  {
    period: "Property/plant/equipment - transportation equipment",
    selector: (item) =>
      item.balance_sheet?.property_plant_and_equipment_transportation_equipment,
    textIndent: true,
  },
  {
    period: "Property/plant/equipment - construction in progress",
    selector: (item) =>
      item.balance_sheet?.property_plant_and_equipment_construction_in_progress,
    textIndent: true,
  },
  {
    period: "Property/plant/equipment - leases",
    selector: (item) => item.balance_sheet?.property_plant_and_equipment_leases,
    textIndent: true,
  },
  {
    period: "Property/plant/equipment - other",
    selector: (item) => item.balance_sheet?.property_plant_and_equipment_other,
    textIndent: true,
  },
  // =====
  {
    period: "Accumulated depreciation total",
    selector: (item) => item.balance_sheet?.accumulated_depreciation_total,
    variant: "heading-sm",
  },
  // --->
  {
    period: "Accumulated depreciation - land and improvement",
    selector: (item) =>
      item.balance_sheet?.accumulated_depreciation_land_and_improvement,
    textIndent: true,
  },
  {
    period: "Accumulated depreciation - buildings",
    selector: (item) => item.balance_sheet?.accumulated_depreciation_buildings,
    textIndent: true,
  },
  {
    period: "Accumulated depreciation - machinery and equipment",
    selector: (item) =>
      item.balance_sheet?.accumulated_depreciation_machinery_and_equipment,
    textIndent: true,
  },
  {
    period: "Accumulated depreciation - transportation equipment",
    selector: (item) =>
      item.balance_sheet?.accumulated_depreciation_transportation_equipment,
    textIndent: true,
  },
  {
    period: "Accumulated depreciation -  construction in progress",
    selector: (item) =>
      item.balance_sheet?.accumulated_depreciation_construction_in_progress,
    textIndent: true,
  },
  {
    period: "Accumulated depreciation -  leases",
    selector: (item) => item.balance_sheet?.accumulated_depreciation_leases,
    textIndent: true,
  },
  {
    period: "accumulated depreciation - other",
    selector: (item) => item.balance_sheet?.accumulated_depreciation_other,
    textIndent: true,
  },
  // =====
  {
    period: "Deferred tax assets",
    selector: (item) => item.balance_sheet?.deferred_tax_assets,
  },
  {
    period: "Net intangible assets",
    selector: (item) => item.balance_sheet?.net_intangible_assets,
    variant: "heading-sm",
  },
  // ---->
  {
    period: "Goodwill net",
    selector: (item) => item.balance_sheet?.goodwill_net,
    variant: "heading-sm",
    textIndent: true,
  },
  {
    period: "Goodwill gross",
    selector: (item) => item.balance_sheet?.goodwill_gross,
    textIndent: true,
  },
  {
    period: "Accumulated goodwill amortization",
    selector: (item) => item.balance_sheet?.accumulated_goodwill_amortization,
    textIndent: true,
  },
  {
    period: "Other intangibles net",
    selector: (item) => item.balance_sheet?.other_intangibles_net,
    variant: "heading-sm",
    textIndent: true,
  },
  {
    period: "Other intangibles gross",
    selector: (item) => item.balance_sheet?.other_intangibles_gross,
    textIndent: true,
  },
  {
    period: "Accumulated amortization of other intangibles",
    selector: (item) =>
      item.balance_sheet?.accumulated_amortization_of_other_intangibles,
    textIndent: true,
  },
  // =====
  {
    period: "Deferred charges",
    selector: (item) => item.balance_sheet?.deferred_charges,
  },
  {
    period: "Other long term assets total",
    selector: (item) => item.balance_sheet?.other_long_term_assets_total,
  },
  {
    period: "Total non current assets",
    selector: (item) => item.balance_sheet?.total_non_current_assets,
  },
  {
    period: "Total assets",
    selector: (item) => item.balance_sheet?.total_assets,
    variant: "heading-sm",
  },
  {
    period: "Short term debt",
    selector: (item) => item.balance_sheet?.short_term_debt,
    variant: "heading-sm",
  },
  // --->
  {
    period: "Current portion of LT debt and capital leases",
    selector: (item) =>
      item.balance_sheet?.current_portion_of_lt_debt_and_capital_leases,
    textIndent: true,
  },
  {
    period: "Other short term debt",
    selector: (item) => item.balance_sheet?.other_short_term_debt,
    variant: "heading-sm",
    textIndent: true,
  },
  {
    period: "Note payable",
    selector: (item) => item.balance_sheet?.note_payable,
    textIndent: true,
  },
  {
    period: "Short term bank loans",
    selector: (item) => item.balance_sheet?.short_term_bank_loans,
    textIndent: true,
  },
  // =====
  {
    period: "Account payable",
    selector: (item) => item.balance_sheet?.account_payable,
  },
  {
    period: "Income tax payable",
    selector: (item) => item.balance_sheet?.income_tax_payable,
  },
  {
    period: "Dividend Payable",
    selector: (item) => item.balance_sheet?.dividends_payable,
  },
  {
    period: "Accrued payroll",
    selector: (item) => item.balance_sheet?.accrued_payroll,
  },
  {
    period: "Deferred income",
    selector: (item) => item.balance_sheet?.deferred_income,
  },
  {
    period: "Other current liabilities",
    selector: (item) => item.balance_sheet?.other_current_liabilities,
  },
  {
    period: "Total current liabilities",
    selector: (item) => item.balance_sheet?.total_current_liabilities,
    variant: "heading-sm",
  },
  {
    period: "Long term debt",
    selector: (item) => item.balance_sheet?.long_term_debt,
    variant: "heading-sm",
  },
  // --->
  {
    period: "Long term debt excl. lease liabilities",
    selector: (item) =>
      item.balance_sheet?.long_term_debt_excl_lease_liabilities,
    textIndent: true,
  },
  {
    period: "Capital and operating lease obligations",
    selector: (item) =>
      item.balance_sheet?.capital_and_operating_lease_obligations,
    textIndent: true,
  },
  // ======
  {
    period: "Provision for risks and charge",
    selector: (item) => item.balance_sheet?.provision_for_risks_and_charge,
  },
  {
    period: "Deferred tax liabilities",
    selector: (item) => item.balance_sheet?.deferred_tax_liabilities,
  },
  {
    period: "Deferred income non current",
    selector: (item) => item.balance_sheet?.deferred_income_non_current,
  },
  {
    period: "Other non current liabilities total",
    selector: (item) => item.balance_sheet?.other_non_current_liabilities_total,
  },
  {
    period: "Total non current liabilities",
    selector: (item) => item.balance_sheet?.total_non_current_liabilities,
    variant: "heading-sm",
  },
  {
    period: "Total liabilities",
    selector: (item) => item.balance_sheet?.total_liabilities,
    variant: "heading-sm",
  },
  {
    period: "Paid in capital",
    selector: (item) => item.balance_sheet?.paid_in_capital,
    variant: "heading-sm",
  },
  // ---->
  {
    period: "Common stock",
    selector: (item) => item.balance_sheet?.common_stock,
    textIndent: true,
  },
  {
    period: "Additional paid in capital",
    selector: (item) => item.balance_sheet?.additional_paid_in_capital,
    textIndent: true,
  },
  {
    period: "Treasury stock common",
    selector: (item) => item.balance_sheet?.treasury_stock_common,
    textIndent: true,
  },
  // =====
  {
    period: "Other common equity",
    selector: (item) => item.balance_sheet?.other_common_equity,
  },
  {
    period: "Retained earnings",
    selector: (item) => item.balance_sheet?.retained_earnings,
  },
  {
    period: "Non controlling interests",
    selector: (item) => item.balance_sheet?.non_controlling_interests,
  },
  {
    period: "Total equity",
    selector: (item) => item.balance_sheet?.total_equity,
    variant: "heading-sm",
  },
  {
    period: "Total liabilities and equity",
    selector: (item) => item.balance_sheet?.total_liabilities_and_equity,
    variant: "heading-sm",
  },
];

const rowCashFlow: FinancialAssetTableRowTemplate[] = [
  {
    period: "Cash from operating activities",
    selector: (item) => item.cash_flow?.cash_from_operating_activities,
    variant: "heading-sm",
  },
  {
    period: "Funds from operations",
    // selector: (item) => item.cash_flow?.cash_from_operating_activities,
    variant: "heading-sm",
  },
  // --->
  {
    period: "Net income (cash flow)",
    textIndent: true,
    // selector: (item) => item.cash_flow, not found
  },
  //  =====
  {
    period: "Depreciation & Amortization (cash flow)",
    selector: (item) => item.income_statement?.depreciation_and_amortization,
    variant: "heading-sm",
  },
  // ---->
  {
    period: "Depreciation/depletion",
    textIndent: true,
    // selector: (item) => item.cash_flow.dep,  not found
  },
  {
    period: "Amortization",
    textIndent: true,
    // selector: (item) => item.cash_flow., not found
  },
  {
    period: "Deferred taxes (cash flow)",
    textIndent: true,
    // selector: (item) => item.cash_flow.def, not found
  },
  {
    period: "Non-cash items",
    selector: (item) => item.cash_flow?.non_cash_items,
    textIndent: true,
  },
  // ====
  {
    period: "Change in working capital",
    selector: (item) => item.cash_flow?.change_in_working_capital,
    variant: "heading-sm",
  },
  {
    period: "Cash from investing activities",
    selector: (item) => item.cash_flow?.cash_from_investing_activities,
    variant: "heading-sm",
  },
  {
    period: "Purchase/sale of business,net",
    // selector: (item) => item.cash_flow, NOT FOUND
    variant: "heading-sm",
  },
  //  --->
  {
    period: "Sale of fixed assets & businesses",
    selector: (item) => item.cash_flow?.sale_of_fixed_assets_and_businesses,
    textIndent: true,
  },
  {
    period: "Purchase/acquisition of business",
    textIndent: true,
    // selector: (item) => item.cash_flow., NOT FOUND
  },
  //  ====
  {
    period: "Purchase/sale of investments, net",
    // selector: (item) => item.cash_flow.puc,  NOT FOUND
    variant: "heading-sm",
  },
  // -->
  {
    period: "Sale/maturity of investments",
    textIndent: true,
    selector: (item) => item.cash_flow?.sales_maturities_of_investment,
  },
  {
    period: "Purchase of investments",
    selector: (item) => item.cash_flow?.purchase_of_investments,
    textIndent: true,
  },
  // ===
  {
    period: "Capital expenditures",
    selector: (item) => item.cash_flow?.capital_expenditures,
    variant: "heading-sm",
  },
  // --->
  {
    period: "Capital expenditures - fixed assets",
    selector: (item) => item.cash_flow?.capital_expenditures_fixed_assets,
    textIndent: true,
  },
  {
    period: "Capital expenditures - other asset",
    selector: (item) => item.cash_flow?.capital_expenditures_other_asset,
    textIndent: true,
  },
  // ====
  {
    period: "Other investing cash flow items, total",
    selector: (item) => item.cash_flow?.other_investing_cash_flow_items_total,
    variant: "heading-sm",
  },
  // --->
  {
    period: "Investing activities – other sources",
    selector: (item) => item.cash_flow?.investing_activities_other_sources,
    textIndent: true,
  },
  {
    period: "Investing activities – other uses",
    selector: (item) => item.cash_flow?.investing_activities_other_uses,
    textIndent: true,
  },
  // ====
  {
    period: "Cash from Financing Activities",
    selector: (item) => item.cash_flow?.cash_from_financing_activities,
    variant: "heading-sm",
  },
  {
    period: "Issuance/retirement of stock, net",
    // selector: (item) => item.cash_flow., NOT FOUND
    variant: "heading-sm",
  },
  // --->
  {
    period: "Sale of common & preferred stock",
    textIndent: true,
    // selector: (item) => item.cash_flow.saleof, NOT FOUND
  },
  {
    period: "Repurchase of common & preferred stock",
    textIndent: true,
    // selector: (item) => item.cash_flow., NOT FOUND
  },
  // ====
  {
    period: "Issuance/retirement of debt, net",
    // selector: (item) => item.cash_flow, NOT FOUND
    variant: "heading-sm",
  },
  {
    period: "Issuance/retirement of long term debt",
    selector: (item) => item.cash_flow?.issuance_retirement_of_other_debt,
    variant: "heading-sm",
  },
  // --->
  {
    period: "Issuance of long term debt",
    selector: (item) => item.cash_flow?.issuance_of_long_term_debt,
    textIndent: true,
  },
  {
    period: "Reduction of long term debt",
    selector: (item) => item.cash_flow?.reduction_of_long_term_debt,
    textIndent: true,
  },
  {
    period: "Issuance/retirement of short term debt",
    selector: (item) => item.cash_flow?.issuance_retirement_of_short_term_debt,
    textIndent: true,
  },
  {
    period: "Issuance/retirement of other debt",
    selector: (item) => item.cash_flow?.issuance_retirement_of_other_debt,
    textIndent: true,
  },
  // ====
  {
    period: "Total cash dividends paid",
    selector: (item) => item.cash_flow?.total_cash_dividends_paid,
    variant: "heading-sm",
  },
  // -->
  {
    period: "Common dividends paid",
    selector: (item) => item.cash_flow?.common_dividends_paid,
    textIndent: true,
  },
  {
    period: "Preferred dividends paid",
    selector: (item) => item.cash_flow?.preferred_dividends_paid,
    textIndent: true,
  },
  // ====
  {
    period: "Other financing cash flow items, total",
    selector: (item) => item.cash_flow?.other_financing_cash_flow_items_total,
    variant: "heading-sm",
  },
  // -->
  {
    period: "Financing activities – other sources",
    selector: (item) => item.cash_flow?.financing_activities_other_sources,
    textIndent: true,
  },
  {
    period: "Financing activities – other uses",
    selector: (item) => item.cash_flow?.financing_activities_other_uses,
    textIndent: true,
  },
  // ====
  {
    period: "Free cash flow",
    selector: (item) => item.cash_flow?.free_cash_flow,
    variant: "heading-sm",
  },
];

const rowRatio: FinancialAssetTableRowTemplate[] = [];
//#endregion

export const financialRowSearchSuggestion: FinancialAssetRowSuggestion[] = [
  ...getSuggestion(rowIncomeStatement, "income"),
  ...getSuggestion(rowBalance, "balance"),
  ...getSuggestion(rowCashFlow, "cashflow"),
  ...getSuggestion(rowRatio, "ratio"),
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
