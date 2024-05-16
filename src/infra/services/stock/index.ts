import { HttpBaseClient } from "@infra/libs/http-base-service";
import { StockType } from "./type";

export class StockService extends HttpBaseClient {
  marketOverview = this.withQuery(
    "stock/market-overview",
    (
      params: StockType.MarketOverview.Request
    ): Promise<StockType.MarketOverview.Response> =>
      this.get("/v1/stock/market-overview", { params })
  );

  price = this.withQuery(
    "stock/price",
    ({ code }: StockType.Price.Request): Promise<StockType.Price.Response> =>
      this.get(`/v1/stock/${code?.toUpperCase()}/price`)
  );

  financialV2 = this.withQuery(
    "stock/financialV2",
    ({
      code,
      ...params
    }: StockType.FinancialV2.Request): Promise<StockType.FinancialV2.Response> =>
      this.get(`/v2/stock/${code}/financial`, { params })
  );

  topGainerLoser = this.withQuery(
    "stock/top-gainers-losers",
    (
      params: StockType.TopGainerLoser.Request
    ): Promise<StockType.TopGainerLoser.Response> =>
      this.get(`/v1/stock/${params}`)
  );

  revenueDiagramOptions = this.withQuery(
    "stock/revenue-diagram-options",
    (code: string): Promise<StockType.RevenueDiagramOptions.Response> =>
      this.get(`/v1/stock/${code.toUpperCase()}/revenue-diagram/option`)
  );

  revenueDiagram = this.withQuery(
    "stock/revenue-diagram",
    ({
      code,
      ...params
    }: StockType.RevenueDiagram.Request): Promise<StockType.RevenueDiagram.Response> =>
      this.get(`/v1/stock/${code.toUpperCase()}/revenue-diagram`, { params })
  );

  companyLeader = this.withQuery(
    "stock/company-leaders",
    ({
      code,
    }: StockType.CompanyLeader.Request): Promise<StockType.CompanyLeader.Response> =>
      this.get(`/v1/stock/${code}/company-leader`)
  );
  profile = this.withQuery(
    "stock/profile",
    ({
      code,
    }: StockType.Profile.Request): Promise<StockType.Profile.Response> =>
      this.get(`/v1/stock/${code}/profile`)
  );

  chartSummary = this.withQuery(
    "stock/chart-summary",
    ({
      code,
    }: StockType.ChartSummary.Request): Promise<StockType.ChartSummary.Response> =>
      this.get(`/v1/stock/${code}/financial-summary`)
  );

  priceChart = this.withQuery(
    "stock/chart-price",
    ({
      code,
      ...params
    }: StockType.ChartPrice.Request): Promise<StockType.ChartPrice.Response> =>
      this.get(`/v1/stock/${code}/chart`, { params })
  );

  stockList = this.withQuery(
    "stock/list",
    (
      params: StockType.StockList.Request
    ): Promise<StockType.StockList.Response> => {
      return this.get("/v1/stock", { params });
    }
  );

  updateStock = this.withQuery(
    "stock/update-competitors",
    ({
      code,
      competitors,
    }: StockType.UpdateCompetitors.Request): Promise<StockType.UpdateCompetitors.Response> =>
      this.put(`/v1/stock/${code}/competitor-preference`, { competitors })
  );

  consensusDetail = this.withQuery(
    "stock/consensus-detail",
    ({
      code,
    }: StockType.ConsensusDetail.Request): Promise<StockType.ConsensusDetail.Response> =>
      this.get(`/v1/stock/${code}/consensus`)
  );

  consensusOverview = this.withQuery(
    "stock/consensusOverview",
    (
      params: StockType.ConsensusOverview.Request
    ): Promise<StockType.ConsensusOverview.Response> =>
      this.get("/v1/stock/consensus-overview", { params })
  );

  comparison = this.withQuery(
    "stock/comparison",
    ({
      code,
    }: StockType.Comparison.Request): Promise<StockType.Comparison.Response> =>
      this.get(`/v1/stock/${code}/comparison-preference`)
  );

  saveComparison = this.withQuery(
    "stock/save-comparison",
    ({
      code,
      comparisons,
    }: StockType.Comparison.RequestSave): Promise<StockType.Comparison.Response> =>
      this.put(`/v1/stock/${code}/comparison-preference`, { comparisons })
  );

  financialSummary = this.withQuery(
    "stock/financial-summary",
    ({
      code,
    }: StockType.FinancialSummary.Request): Promise<StockType.FinancialSummary.Response> =>
      this.get(`/v1/stock/${code}/financial/summary`, { timeout: 40000 })
  );

  //#region MATRIX
  comparisonGetAllMatrixView = this.withQuery(
    "stock/comparison-get-all-metrix-view",
    ({
      code,
    }: StockType.ComparisonGetAllMatrixView.Request): Promise<StockType.ComparisonGetAllMatrixView.Response> =>
      this.get(`/v1/stock/${code}/comparison-preference/matrix`)
  );

  comparisonCreateMatrixView = this.withQuery(
    "stock/comparison-create-metrix-view",
    ({
      code,
      ...data
    }: StockType.ComparisonCreateMatrixView.Request): Promise<StockType.ComparisonCreateMatrixView.Response> =>
      this.post(`/v1/stock/${code}/comparison-preference/matrix/view`, data)
  );

  comparisonSaveMatrixView = this.withQuery(
    "stock/comparison-save-metrix-view",
    ({
      code,
      viewId,
      matrices,
    }: StockType.ComparisonSaveMatrixView.Request): Promise<StockType.ComparisonSaveMatrixView.Response> =>
      this.put(
        `/v1/stock/${code}/comparison-preference/matrix/view/${viewId}`,
        { matrices }
      )
  );

  listMatrixDict = this.withQuery(
    "stock/list-matrix-dict",
    (): Promise<StockType.ListMatrixDict.Response> => this.get(`/v1/matrix`)
  );

  listMatrixDictByKeyword = this.withQuery(
    "stock/list-matrix-dict-by-keyword",
    (
      params: StockType.ListMatrixDict.Request
    ): Promise<StockType.ListMatrixDict.Response> =>
      this.get(`/v1/matrix`, { params })
  );

  listMatrixDictByGroup = this.withQuery(
    "stock/list-matrix-dict",
    (): Promise<StockType.ListMatrixDict.ResponseGroupBy> =>
      this.get(`/v1/matrix`, { params: { group_by: "CATEGORY" } })
  );

  viewMatrixScore = this.withQuery(
    "stock/view-matrix-score",
    ({
      code,
      viewId,
    }: StockType.MatrixScore.Request): Promise<
      StockType.MatrixScore.Response[]
    > => {
      return Promise.all<StockType.MatrixScore.Response>(
        viewId.map((id) =>
          this.get(
            `/v1/stock/${code}/comparison-preference/matrix/view/${id}/score`
          )
        )
      );
    }
  );

  deleteView = this.withQuery(
    "stock/delete-view",
    ({
      code,
      viewId,
    }: StockType.DeleteView.Request): Promise<StockType.DeleteView.Response> =>
      this.delete(
        `/v1/stock/${code}/comparison-preference/matrix/view/${viewId}`
      )
  );
}
//#endregion
