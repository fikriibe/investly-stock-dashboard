import { HttpBaseClient } from "@infra/libs/http-base-service";
import { StockType } from "./type";

export class StockService extends HttpBaseClient {
  marketOverview = this.withQuery(
    "stock/market-overview",
    (
      params: StockType.MarketOverview.Request
    ): Promise<StockType.MarketOverview.Response> =>
      this.get("market-overview", { params })
  );

  financialAsset = this.withQuery(
    "stock/financial",
    ({
      code,
      ...params
    }: StockType.FinancialAsset.Request): Promise<StockType.FinancialAsset.Response> =>
      this.get(`${code}/financial`, { params })
  );
}
