import { InvestlyApiMeta, InvestlyApiResponse } from "@type/api";

export namespace NewsServiceType {
  interface NewsRequest {
    page?: number;
    perpage?: number;
    q?: string;
    order_by?: "date" | "relevance";
    sort?: "asc" | "desc";
  }
  interface StockItem {
    code: string;
    change_percentage: number;
    Type: "INDEX" | "STOCK";
  }
  export interface NewsItem {
    title: string;
    desc: string;
    link: string;
    image: string;
    published_date?: string;
    site_name: string;
    tag: {
      stock: StockItem[];
    };
  }

  export namespace NewsList {
    export type Request = NewsRequest;
    export interface Response extends InvestlyApiResponse<NewsItem[]> {
      meta: InvestlyApiMeta;
    }
  }
}
