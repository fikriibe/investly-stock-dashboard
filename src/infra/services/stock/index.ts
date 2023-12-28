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

  price = this.withQuery(
    "stock/price",
    ({ code }: StockType.Price.Request): Promise<StockType.Price.Response> =>
      this.get(`${code?.toUpperCase()}/price`)
  );

  financialAsset = this.withQuery(
    "stock/financial",
    ({
      code,
      ...params
    }: StockType.FinancialAsset.Request): Promise<StockType.FinancialAsset.Response> =>
      this.get(`${code}/financial`, { params })
  );

  topGainerLoser = this.withQuery(
    "stock/top-gainers-losers",
    (
      params: StockType.TopGainerLoser.Request
    ): Promise<StockType.TopGainerLoser.Response> => this.get(`${params}`)
  );

  revenueDiagram = this.withQuery(
    "stock/revenue-diagram",
    ({
      code,
      ...params
    }: StockType.RevenueDiagram.Request): Promise<StockType.RevenueDiagram.Response> =>
      this.get(`${code.toUpperCase()}/revenue-diagram`, { params })
  );
}
