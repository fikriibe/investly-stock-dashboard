export type InvestlyApiMeta = {
  per_page: number;
  current_page: number;
  last_page: number;
  is_load_more: boolean;
};

export interface InvestlyApiResponse<D = any, M = undefined> {
  status: boolean;
  messages: string;
  meta: M;
  data: D;
}

export interface InvestlyRequestPagination {
  perpage: number;
  page: number;
}
