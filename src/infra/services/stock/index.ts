import { HttpBaseClient } from "@infra/libs/http-base-service";
import { StockType } from "./type";

export class StockService extends HttpBaseClient {
  marketOverview = this.withQuery(
    "stock/market-overview",
    (
      params: StockType.MarketOverview.Request
    ): Promise<StockType.MarketOverview.Response> =>
      this.get("/market-overview", { params })
  );

  price = this.withQuery(
    "stock/price",
    ({ code }: StockType.Price.Request): Promise<StockType.Price.Response> =>
      this.get(`/${code?.toUpperCase()}/price`)
  );

  financialAsset = this.withQuery(
    "stock/financial",
    ({
      code,
      ...params
    }: StockType.FinancialAsset.Request): Promise<StockType.FinancialAsset.Response> =>
      this.get(`/${code}/financial`, { params })
  );

  financialV2 = this.withQuery(
    "stock/financialV2",
    ({
      code,
      ...params
    }: StockType.FinancialV2.Request): Promise<StockType.FinancialV2.Response> =>
      this.get(`/${code}/financial`, { params })
  );

  topGainerLoser = this.withQuery(
    "stock/top-gainers-losers",
    (
      params: StockType.TopGainerLoser.Request
    ): Promise<StockType.TopGainerLoser.Response> => this.get(`/${params}`)
  );

  revenueDiagram = this.withQuery(
    "stock/revenue-diagram",
    ({
      code,
      ...params
    }: StockType.RevenueDiagram.Request): Promise<StockType.RevenueDiagram.Response> =>
      this.get(`/${code?.toUpperCase()}/revenue-diagram`, { params })
  );

  companyLeader = this.withQuery(
    "stock/company-leaders",
    ({
      code,
    }: StockType.CompanyLeader.Request): Promise<StockType.CompanyLeader.Response> =>
      this.get(`/${code}/company-leader`)
  );
  profile = this.withQuery(
    "stock/profile",
    ({
      code,
    }: StockType.Profile.Request): Promise<StockType.Profile.Response> =>
      this.get(`/${code}/profile`)
  );

  chartSummary = this.withQuery(
    "stock/chart-summary",
    ({
      code,
    }: StockType.ChartSummary.Request): Promise<StockType.ChartSummary.Response> =>
      this.get(`/${code}/financial-summary`)
  );

  priceChart = this.withQuery(
    "stock/chart-price",
    ({
      code,
      ...params
    }: StockType.ChartPrice.Request): Promise<StockType.ChartPrice.Response> =>
      this.get(`/${code}/chart`, { params })
  );

  stockList = this.withQuery(
    "stock/list",
    (
      params: StockType.StockList.Request
    ): Promise<StockType.StockList.Response> => {
      return this.get("", { params });
    }
  );

  updateStock = this.withQuery(
    "stock/update-competitors",
    ({
      code,
      competitors,
    }: StockType.UpdateCompetitors.Request): Promise<StockType.UpdateCompetitors.Response> =>
      this.put(`/${code}/competitor-preference`, { competitors })
  );

  consensusDetail = this.withQuery(
    "stock/consensus-detail",
    ({
      code,
    }: StockType.ConsensusDetail.Request): Promise<StockType.ConsensusDetail.Response> =>
      this.get(`/${code}/consensus`)
  );

  consensusOverview = this.withQuery(
    "stock/consensusOverview",
    (
      params: StockType.ConsensusOverview.Request
    ): Promise<StockType.ConsensusOverview.Response> =>
      this.get("/consensus-overview", { params })
  );

  comparison = this.withQuery(
    "stock/comparison",
    ({
      code,
    }: StockType.Comparison.Request): Promise<StockType.Comparison.Response> =>
      this.get(`/${code}/comparison-preference`)
  );

  saveComparison = this.withQuery(
    "stock/save-comparison",
    ({
      code,
      comparisons,
    }: StockType.Comparison.RequestSave): Promise<StockType.Comparison.Response> =>
      this.put(`/${code}/comparison-preference`, { comparisons })
  );

  financialSummary = this.withQuery(
    "stock/financial-summary",
    ({
      code,
    }: StockType.FinancialSummary.Request): Promise<StockType.FinancialSummary.Response> =>
      this.get(`/${code}/financial/summary`)
  );
}
