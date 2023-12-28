import { InvestlyApiResponse } from "@type/api";

export namespace GetAnalaysisRating {
  type ItemAnalysis = {
    target_price: number;
    action: "BUY" | "SELL";
    file_url: string;
    file_name?: string;
  };
  export type Response = InvestlyApiResponse<ItemAnalysis[]>;
}
