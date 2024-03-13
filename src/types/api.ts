export type InvestlyApiMeta = {
  per_page: number;
  current_page: number;
  last_page: number;
  is_load_more: boolean;
};

export interface InvestlyApiResponse<D = any> {
  status: boolean;
  messages: string;
  data: D;
}

export interface InvestlyRequestPagination {
  perpage?: number;
  page?: number;
}
