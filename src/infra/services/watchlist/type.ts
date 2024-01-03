import {
  InvestlyApiMeta,
  InvestlyApiResponse,
  InvestlyRequestPagination,
} from "@type/api";

export namespace WatchlistServiceType {
  export interface IndexItem {
    code: string;
    name: string;
    change: number;
    change_percentage: number;
    price: number;
    chart: { date: string; price: number }[];
  }

  export namespace WatchList {
    export type Request = {
      stock_code: string;
    };
    export type Response = InvestlyApiResponse<IndexItem[]>;
    export type AddRemoveResponse = InvestlyApiResponse<IndexItem>;
  }

  export namespace SearchIndex {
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
      type: "INDEX" | "STOCK";
    } & InvestlyRequestPagination;
    export type Response = InvestlyApiResponse<IndexItem[]> & {
      meta: InvestlyApiMeta;
    };
  }
}
