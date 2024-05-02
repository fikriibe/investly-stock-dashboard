import {
  InvestlyApiMeta,
  InvestlyApiResponse,
  InvestlyRequestPagination,
} from "@type/api";

export namespace StockType {
  export namespace MarketOverview {
    export interface Item {
      stock: {
        id: string;
        code: string;
        name: string;
        logo_url: string;
      };
      overview: {
        closed_price: number;
        market_cap: number;
        change_percentage: number;
        volume: number;
        pe: number;
        sector: string;
      };
      performance: {
        price: number;
        "1d": number;
        "5d": number;
        "1m": number;
        "3m": number;
        "6m": number;
        ytd: number;
        "1y": number;
        "5y": number;
        "10y": number;
        max: number;
      };
      income_statement: {
        revenue: number;
        revenue_growth: number;
        gross_profit: number;
        operating_income: number;
        net_income: number;
        ebitda: number;
        eps_diluted: number;
        eps_diluted_growth: number;
      };
      valuation: {
        market_cap: number;
        pe: number;
        peg: number;
        ps: number;
        pb: number;
        pcf: number;
        pfcf: number;
        enterprise_value: number;
      };
    }
    export type Request = InvestlyRequestPagination;
    export interface Response extends InvestlyApiResponse<Item[]> {
      meta: InvestlyApiMeta;
    }
  }

  export namespace TopGainerLoser {
    export interface Item {
      code: string;
      name: string;
      change: number;
      change_percentage: number;
    }
    export type Request = "top-gainer" | "top-loser";
    export type Response = InvestlyApiResponse<Item[]>;
  }

  export namespace Price {
    export interface Request {
      code: string;
    }

    export type Response = InvestlyApiResponse<{
      stock: {
        id: string;
        code: string;
        name: string;
        logo_url: string;
      };
      price: number;
      open: number;
      previous_close: number;
      change: number;
      change_percentage: number;
      day_low: number;
      day_high: number;
      year_high: number;
      year_low: number;
      market_cap: number;
      eps: number;
      pe: number;
      sector: string;
      update_at: string;
    }>;
  }

  export namespace FinancialV2 {
    export type TimeFrame = "1Y" | "3Y" | "5Y" | "10Y" | "ALL";

    export type IncomeStatement = {
      after_tax_other_income_or_expense: number;
      average_basic_share_outstanding: number;
      basic_eps: number;
      cost_of_goods_sold: number;
      diluted_adjustment: number;
      diluted_eps: number;
      diluted_net_income_to_common_shareholders: number;
      diluted_shares_outstanding: number;
      discounted_operations: number;
      ebit: number;
      ebitda: number;
      equity_in_earnings: number;
      general_and_administrative_expenses: number;
      gross_profit: number;
      impairments: number;
      income_tax_credits: number;
      income_tax_current: number;
      income_tax_deferred: number;
      interest_capitalized: number;
      interest_expense_net_of_interest_capitalized: number;
      interest_expense_on_debt: number;
      legal_claim_expense: number;
      miscellaneous_non_operating_expense: number;
      net_income: number;
      non_controlling_or_minority_interest: number;
      non_operating_income_excl_interest_expense: number;
      non_operating_income_total: number;
      non_operating_interest_income: number;
      operating_expense_excl_cogs: number;
      operating_income: number;
      other_exceptional_charges: number;
      other_operating_expenses_total: number;
      preferred_dividends: number;
      pretax_equity_in_earnings: number;
      pretax_income: number;
      production_cost: number;
      research_and_development: number;
      restructuring_charge: number;
      sales_and_revenue: number;
      selling_general_admin_expenses_total: number;
      taxes: number;
      unrealized_gain_or_loss: number;
      unusual_income_or_expense: number;
      variable_cost: number;

      depreciation_and_amortization: number;
      depreciation_and_amortization_growth: number;
      depreciation: number;
    };

    export type BalanceSheet = {
      account_payable: number;
      accrued_payroll: number;
      accumulated_amortization_of_other_intangibles: number;
      accumulated_depreciation_buildings: number;
      accumulated_depreciation_construction_in_progress: number;
      accumulated_depreciation_land_and_improvement: number;
      accumulated_depreciation_leases: number;
      accumulated_depreciation_machinery_and_equipment: number;
      accumulated_depreciation_other: number;
      accumulated_depreciation_total: number;
      accumulated_depreciation_transportation_equipment: number;
      accumulated_goodwill_amortization: number;
      additional_paid_in_capital: number;
      capital_and_operating_lease_obligations: number;
      cash_and_cash_equivalents: number;
      cash_and_short_term_investment: number;
      common_stock: number;
      current_portion_of_lt_debt_and_capital_leases: number;
      deferred_charges: number;
      deferred_income: number;
      deferred_income_non_current: number;
      deferred_tax_assets: number;
      deferred_tax_liabilities: number;
      dividends_payable: number;
      goodwill_gross: number;
      goodwill_net: number;
      impairment_of_account_receivables: number;
      income_tax_payable: number;
      inventory_finished_goods: number;
      inventory_progress_payment_and_other: number;
      inventory_raw_materials: number;
      inventory_work_in_progress: number;
      investment_in_unconsolidated_subsidiries: number;
      long_term_debt: number;
      long_term_debt_excl_lease_liabilities: number;
      long_term_investment: number;
      net_intangible_assets: number;
      non_controlling_interests: number;
      note_payable: number;
      note_receivable_long_term: number;
      other_common_equity: number;
      other_current_asset_total: number;
      other_current_liabilities: number;
      other_intangibles_gross: number;
      other_intangibles_net: number;
      other_investment: number;
      other_long_term_assets_total: number;
      other_non_current_liabilities_total: number;
      other_receivables_third_parties: number;
      other_short_term_debt: number;
      paid_in_capital: number;
      prepaid_expense: number;
      property_plant_and_equipment_buildings: number;
      property_plant_and_equipment_construction_in_progress: number;
      property_plant_and_equipment_gross: number;
      property_plant_and_equipment_land_and_improvement: number;
      property_plant_and_equipment_leases: number;
      property_plant_and_equipment_machinery_and_equipment: number;
      property_plant_and_equipment_net: number;
      property_plant_and_equipment_other: number;
      property_plant_and_equipment_transportation_equipment: number;
      provision_for_risks_and_charge: number;
      retained_earnings: number;
      short_term_bank_loans: number;
      short_term_debt: number;
      short_term_investments: number;
      total_assets: number;
      total_current_assets: number;
      total_current_liabilities: number;
      total_equity: number;
      total_inventory: number;
      total_liabilities: number;
      total_liabilities_and_equity: number;
      total_non_current_assets: number;
      total_non_current_liabilities: number;
      trade_receivables_gross: number;
      trade_receivables_net: number;
      trade_receivables_netto: number;
      treasury_stock_common: number;
    };

    export type CashFlow = {
      capital_expenditures: number;
      capital_expenditures_fixed_assets: number;
      capital_expenditures_other_asset: number;
      cash_from_financing_activities: number;
      cash_from_investing_activities: number;
      cash_from_operating_activities: number;
      change_in_cash_and_cash_equivalent: number;
      common_dividends_paid: number;
      financing_activities_other_sources: number;
      financing_activities_other_uses: number;
      free_cash_flow: number;
      investing_activities_other_sources: number;
      investing_activities_other_uses: number;
      issuance_of_long_term_debt: number;
      issuance_retirement_of_other_debt: number;
      issuance_retirement_of_short_term_debt: number;
      non_cash_items: number;
      other_financing_cash_flow_items_total: number;
      other_investing_cash_flow_items_total: number;
      preferred_dividends_paid: number;
      purchase_of_investments: number;
      reduction_of_long_term_debt: number;
      sale_of_fixed_assets_and_businesses: number;
      total_cash_dividends_paid: number;

      change_in_working_capital: number;
      change_in_working_capital_growth: number;
      sales_maturities_of_investment: number;
    };

    export type Item = {
      id: string;
      code: string;
      provider: string;
      year: number;
      period: string;
      date: string;
      currency: "IDR" | "USD";
      stock: null;
      income_statement: IncomeStatement | null;
      balance_sheet: BalanceSheet | null;
      cash_flow: CashFlow | null;
      ratio: null;
      key_metric: null;
    };

    export type Request = {
      code: string;
      period: "annual" | "quarter";
      timeframe: TimeFrame;
      currency: "IDR" | "USD";
      sort?: "desc" | "asc";
    };

    export type Response = InvestlyApiResponse<Item[]>;
  }

  export namespace CompanyLeader {
    export interface Item {
      Title: string;
      Name: string;
    }
    export interface Request {
      code: string;
    }

    export type Response = InvestlyApiResponse<Item[]>;
  }

  export namespace Profile {
    export interface Item {
      ipo_date: string;
      sector: string;
      industry: string;
      description: string;
      address: string;
      country: string;
      ceo: string;
    }
    export interface Request {
      code: string;
    }

    export type Response = InvestlyApiResponse<Item>;
  }

  export namespace ChartSummary {
    interface ItemScore {
      score: number;
      summary: string;
    }
    export interface Item {
      code: string;
      financial_health: ItemScore;
      profitability: ItemScore;
      efficiency: ItemScore;
      growth: ItemScore;
      dividen: ItemScore;
      valuation: ItemScore;
      name: string;
      market_cap: number;
    }
    export interface Request {
      code: string;
    }

    interface data {
      current: Item;
      competitor: Item[];
    }

    export type Response = InvestlyApiResponse<data>;
  }

  export namespace RevenueDiagramOptions {
    export type Item = {
      year: number
      periods: string[]
    }

    export type Response = InvestlyApiResponse<{code: string, options: Item[]}>
  }
  export namespace RevenueDiagram {
    export interface ItemData {
      label: string;
      percentage: number;
      value: number;
      income?: ItemData[];
      expense?: ItemData[];
    }

    export interface SourceData {
      label: string;
      percentage: number;
      value: number;
    }

    export interface Request {
      code: string;
      period: string;
      year: number;
    }

    export interface Response
      extends InvestlyApiResponse<{
        source: SourceData[] | null;
        data: ItemData | null;
      }> {}
  }

  export namespace ConsensusOverview {
    export interface ConsensusItem {
      id: string;
      code: string;
      action: string;
      company_name: string;
      document: {
        name_display: string;
        full_path: string;
        size: number;
        mime_type: ".pdf";
      };
      target_price: number;
      initial_price: number;
      created_at: string;
    }

    export interface Item {
      code: string;
      name: string;
      logo_url: string;
      action: {
        buy: {
          percentage: number;
          total: number;
        };
        sell: {
          percentage: number;
          total: number;
        };
      };
      consensus: ConsensusItem[];
    }

    export type Request = InvestlyRequestPagination;

    export interface Response extends InvestlyApiResponse<Item[]> {
      meta: InvestlyApiMeta;
    }
  }

  export namespace ConsensusDetail {
    export interface Request {
      code: string;
    }
    export type Response = InvestlyApiResponse<ConsensusOverview.Item>;
  }

  export namespace ChartPrice {
    export interface Request {
      code: string;
      timeframe?:
        | "1D"
        | "1W"
        | "1M"
        | "3M"
        | "6M"
        | "1Y"
        | "3Y"
        | "5Y"
        | "10Y"
        | "YTD"
        | "ALL";
    }
    export type Response = InvestlyApiResponse<
      {
        date: string;
        price: number;
        change_percentage: number;
        change: number;
      }[]
    >;
  }

  export namespace StockList {
    export type IndexItem = {
      id: string;
      code: string;
      name: string;
      logo_url: string;
      sector: string;
    };
    export type Request = {
      q?: string;
      sort?: "asc" | "desc";
      type: "INDEX" | "STOCK" | "STOCK,INDEX";
      sector?: string;
    } & InvestlyRequestPagination;
    export type Response = InvestlyApiResponse<IndexItem[]> & {
      meta: InvestlyApiMeta;
    };
  }

  export namespace UpdateCompetitors {
    export type Request = {
      code: string;
      competitors: string[];
    };
    export type Response = InvestlyApiResponse;
  }

  export namespace Comparison {
    export type Request = {
      code: string;
    };
    export type Response = InvestlyApiResponse<StockList.IndexItem[]>;

    export type RequestSave = {
      code: string;
      comparisons: string[];
    };
  }

  export namespace FinancialSummary {
    export type Request = {
      code: string;
    };
    export type Response = InvestlyApiResponse<
      Record<"code" | "summary", string>
    >;
  }

  export type Matrix = {
    code: string;
    label: string;
    desc: string;
    is_premium: boolean;
    category: string;
    unit: string;
    default_period: string;
  };

  export type MatrixView = {
    id: string;
    title: string;
    matrices: Matrix[];
  };

  export namespace ComparisonGetAllMatrixView {
    export type Request = {
      code: string;
    };
    export type Response = InvestlyApiResponse<MatrixView[]>;
  }

  export namespace ComparisonCreateMatrixView {
    export type Request = {
      code: string;
      title: string;
      matrices: string[];
    };
    export type Response = InvestlyApiResponse<MatrixView>;
  }

  export namespace ComparisonSaveMatrixView {
    export type Request = {
      code: string;
      viewId: string;
      matrices: string[];
    };
    export type Response = InvestlyApiResponse<null>;
  }

  export namespace ListMatrixDict {
    export type Request = {
      q?: string;
    };

    export type Response = InvestlyApiResponse<Matrix[]>;

    export type ResponseGroupBy = InvestlyApiResponse<Record<string, Matrix[]>>;
  }

  export namespace MatrixScore {
    export type Item = {
      matrix: Matrix;
      score: Record<string, number>;
    };
    export type Request = {
      code: string;
      viewId: string[];
    };
    export type Response = InvestlyApiResponse<Item[]>;
  }

  export namespace DeleteView {
    export type Request = {
      code: string;
      viewId: string;
    };
    export type Response = InvestlyApiResponse<null>;
  }
}
