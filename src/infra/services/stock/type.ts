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

  export namespace FinancialAsset {
    export type TimeFrame = "1Y" | "3Y" | "5Y" | "10Y" | "ALL";
    export interface Item {
      id: string;
      code: string;
      provider: string;
      year: number;
      period: string;
      date: string;
      currency: string;
      income_statement?: {
        revenue: number;
        revenue_growth: number;
        ebitda: number;
        ebitda_growth: number;
        ebitda_ratio: number;
        ebitda_ratio_growth: number;
        operating_income: number;
        operating_income_growth: number;
        operating_income_ratio: number;
        operating_income_ratio_growth: number;
        net_income: number;
        net_income_growth: number;
        net_income_ratio: number;
        net_income_ratio_growth: number;
        eps: number;
        eps_growth: number;
        eps_diluted: number;
        eps_diluted_growth: number;
        operating_expense: number;
        operating_expense_growth: number;
        interest_income: number;
        interest_expense: number;
        interest_expense_growth: number;
        gross_profit: number;
        gross_profit_growth: number;
        cost_of_revenue: number;
        cost_of_revenue_growth: number;
        research_and_development_expense: number;
        research_and_development_expense_growth: number;
        general_and_administrative_expense: number;
        general_and_administrative_expense_growth: number;
        selling_and_marketing_expense: number;
        selling_and_marketing_expense_growth: number;
        selling_general_and_administrative_expense: number;
        other_expense: number;
        other_expense_growth: number;
        cost_and_expense: number;
        cost_and_expense_growth: number;
        depreciation_and_amortization: number;
        depreciation_and_amortization_growth: number;
        income_before_tax: number;
        income_before_tax_growth: number;
        income_before_tax_ratio: number;
        income_before_tax_ratio_growth: number;
        income_tax_expense: number;
        income_tax_expense_growth: number;
        weighted_average_shs_out: number;
        weighted_average_shs_out_growth: number;
        weighted_average_shs_out_dil: number;
        weighted_average_shs_out_dil_growth: number;
      };
      balance_sheet?: {
        total_asset: number;
        total_assetGrowth: number;
        total_liabilities: number;
        total_liabilitiesGrowth: number;
        total_equity: number;
        total_debt: number;
        total_debtGrowth: number;
        total_investment: number;
        total_investmentGrowth: number;
        cash_and_cash_equivalent: number;
        cash_and_cash_equivalentGrowth: number;
        cash_and_short_term_investment: number;
        cash_and_short_term_investmentGrowth: number;
        short_term_nvestment: number;
        short_term_nvestment_growth: number;
        net_receivables: number;
        net_receivables_growth: number;
        inventory: number;
        inventory_growth: number;
        other_current_asset: number;
        other_current_asset_growth: number;
        total_current_asset: number;
        total_current_asset_growth: number;
        property_plant_equipment_net: number;
        property_plant_equipment_net_growth: number;
        goodwill: number;
        goodwill_growth: number;
        intangible_asset: number;
        intangible_asset_growth: number;
        goodwill_and_intangible_asset: number;
        goodwill_and_intangible_asset_growth: number;
        long_term_investment: number;
        long_term_investment_growth: number;
        tax_asset: number;
        tax_asset_growth: number;
        other_non_current_asset: number;
        other_non_current_asset_growth: number;
        total_non_current_asset: number;
        total_non_current_asset_growth: number;
        other_asset: number;
        other_asset_growth: number;
        account_payables: number;
        account_payables_growth: number;
        short_term_debt: number;
        short_term_debt_growth: number;
        tax_payables: number;
        tax_payables_growth: number;
        deferred_revenue: number;
        deferred_revenue_growth: number;
        other_current_liabilities: number;
        other_current_liabilities_growth: number;
        total_current_liabilities: number;
        total_current_liabilities_growth: number;
        long_term_debt: number;
        long_term_debt_growth: number;
        deferred_revenue_non_current: number;
        deferred_revenue_non_current_growth: number;
        deferred_tax_liabilities_non_current: number;
        deferred_tax_liabilities_non_current_growth: number;
        other_non_current_liabilities: number;
        other_non_current_liabilities_growth: number;
        total_non_current_liabilities: number;
        total_non_current_liabilities_growth: number;
        other_liabilities: number;
        other_liabilities_growth: number;
        common_stock: number;
        common_stock_growth: number;
        retained_earnings: number;
        retained_earnings_growth: number;
        accumulated_other_comprehensive_income_loss: number;
        accumulated_other_comprehensive_income_loss_growth: number;
        other_total_stockholders_equity: number;
        other_total_stockholders_equity_growth: number;
        total_stockholders_equity: number;
        total_stockholders_equity_growth: number;
        total_liabilities_and_stockholders_equity: number;
        total_liabilities_and_stockholders_equity_growth: number;
        net_debt: number;
        net_debt_growth: number;
      };
      cash_flow?: {
        net_income: number;
        net_income_growth: number;
        accounts_receivable: number;
        accounts_receivable_growth: number;
        accounts_payable: number;
        accounts_payable_growth: number;
        dividend_paid: number;
        dividend_paid_growth: number;
        operating_cash_flow: number;
        operating_cash_flow_growth: number;
        capital_expenditure: number;
        capital_expenditure_growth: number;
        depreciation_and_amortization: number;
        depreciation_and_amortization_growth: number;
        deferred_income_tax: number;
        deferred_income_tax_growth: number;
        stock_based_compensation: number;
        stock_based_compensation_growth: number;
        change_in_working_capital: number;
        change_in_working_capital_growth: number;
        inventory: number;
        inventory_growth: number;
        other_working_capital: number;
        other_working_capital_growth: number;
        other_non_cash_item: number;
        other_non_cash_item_growth: number;
        net_cash_provided_by_operating_activities: number;
        net_cash_provided_by_operating_activities_growth: number;
        investment_in_property_plant_and_equipment: number;
        investment_in_property_plant_and_equipment_growth: number;
        acquisitions_net: number;
        acquisitions_net_growth: number;
        purchases_of_investment: number;
        purchases_of_investment_growth: number;
        sales_maturities_of_investment: number;
        sales_maturities_of_investment_growth: number;
        other_investing_activites: number;
        other_investing_activites_growth: number;
        net_cash_used_for_investing_activites: number;
        net_cash_used_for_investing_activites_growth: number;
        debt_repayment: number;
        debt_repayment_growth: number;
        common_stock_issued: number;
        common_stock_issued_growth: number;
        common_stock_repurchased: number;
        common_stock_repurchased_growth: number;
        dividends_paid: number;
        dividends_paid_growth: number;
        other_financing_activites: number;
        other_financing_activites_growth: number;
        net_cash_used_provided_by_financing_activities: number;
        net_cash_used_provided_by_financing_activities_growth: number;
        effect_of_forex_change_on_cash: number;
        effect_of_forex_change_on_cash_growth: number;
        net_change_in_cash: number;
        net_change_in_cash_growth: number;
        cash_at_end_of_period: number;
        cash_at_end_of_period_growth: number;
        cash_at_beginning_of_period: number;
        cash_at_beginning_of_period_growth: number;
        free_cashflow: number;
        free_cashflow_growth: number;
      };
      ratio?: {
        current_ratio: number;
        quick_ratio: number;
        cash_ratio: number;
        gross_profit_margin: number;
        operating_profit_margin: number;
        pretax_profit_margin: number;
        net_profit_margin: number;
        return_on_asset: number;
        return_on_equity: number;
        return_on_capital_employed: number;
        debt_ratio: number;
        debt_equity_ratio: number;
        payables_turnover: number;
        inventory_turnover: number;
        fixed_asset_turnover: number;
        asset_turnover: number;
        operating_cashflow_per_share: number;
        free_cashflow_per_share: number;
        cash_per_share: number;
        payout_ratio: number;
        operating_cashflow_sales_ratio: number;
        free_cashflow_operating_cashflow_ratio: number;
        cashflow_coverage_ratio: number;
        capital_expenditure_coverage_ratio: number;
        dividend_paid_and_capex_coverage_ratio: number;
        dividend_payout_ratio: number;
        price_book_value_ratio: number;
        price_to_book_ratio: number;
        price_to_sales_ratio: number;
        price_earning_ratio: number;
        price_to_free_cashflow_ratio: number;
        price_to_operating_cashflow_ratio: number;
        price_cashflow_ratio: number;
        price_earning_to_growth_ratio: number;
        price_sales_ratio: number;
        dividend_yield: number;
        price_fair_value: number;
        days_of_sales_outstanding: number;
        days_of_inventory_outstanding: number;
        operating_cycle: number;
        days_of_payables_outstanding: number;
        cash_conversion_cycle: number;
        effective_tax_rate: number;
        net_income_per_ebt: number;
        ebt_per_ebit: number;
        ebit_per_revenue: number;
        long_term_debt_To_capitalization: number;
        total_debt_to_capitalization: number;
        interest_coverage: number;
        cashflow_to_debt_ratio: number;
        company_equity_multiplier: number;
        receivables_turnover: number;
        short_term_coverage_ratio: number;
        enterprise_value_multiple: number;
      };
      key_metric: {
        book_value_per_share: number;
      };
    }
    export interface Request {
      code: string;
      period: "annual" | "quarter";
      limit?: number;
      sort?: "desc" | "asc";
      timeframe?: TimeFrame;
      currency?: "IDR" | "USD";
    }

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
  export namespace RevenueDiagram {
    export interface ItemData {
      label: string;
      percentage: number;
      value: number;
      income?: ItemData[];
      expense?: ItemData[];
    }

    export interface Request {
      code: string;
      period: "Q1" | "Q2" | "Q3" | "Q4" | "FY";
      year: number;
    }

    export interface Response
      extends InvestlyApiResponse<{
        source: {
          label: string;
          percentage: number;
          value: number;
        }[];
        data: ItemData;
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
}
