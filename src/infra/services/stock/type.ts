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

  export namespace TopGainerLoserType {
    export interface Item {
      id: string;
      code: string;
      name: string;
      change_percentage: number;
    }
  }
}
