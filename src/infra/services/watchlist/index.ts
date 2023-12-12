import { HttpBaseClient } from "@infra/libs/http-base-service";
import { WatchlistServiceType } from "./type";

export class WatchlistService extends HttpBaseClient {
  addRemoveWatchlist = this.withQuery(
    "edit-watch-list",
    (
      body: WatchlistServiceType.WatchList.Request
    ): Promise<WatchlistServiceType.WatchList.AddRemoveResponse> => {
      return this.post("v1/stock/watchlist", body);
    }
  );
  getWatchlist = this.withQuery(
    "watch-list",
    (): Promise<WatchlistServiceType.WatchList.Response> => {
      return this.get("v1/stock/watchlist");
    }
  );
  searchIndex = this.withQuery(
    "search-index",
    (
      params: WatchlistServiceType.SearchIndex.Request
    ): Promise<WatchlistServiceType.SearchIndex.Response> => {
      return this.get("v1/stock", { params });
    }
  );
}
