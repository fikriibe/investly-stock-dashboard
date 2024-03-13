import { StockType } from "@infra/services/stock/type";

export const CUSTOMER_SUPPORT_WHATSAPP = "6282113502439";

export const ARRAY_FILTER: StockType.ChartPrice.Request["timeframe"][] = [
  "1D",
  "1W",
  "1M",
  "3M",
  "YTD",
  "1Y",
  "3Y",
  "5Y",
];
