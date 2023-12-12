import { HttpBaseClient } from "@infra/libs/http-base-service";
import { NewsServiceType } from "./type";

export class NewsService extends HttpBaseClient {
  newsList = this.withQuery(
    "news-list",
    (
      params: NewsServiceType.NewsList.Request
    ): Promise<NewsServiceType.NewsList.Response> => {
      return this.get("v1/news", { params });
    }
  );
}
