import { InvestlyApiResponse } from "@type/api";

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
}
