import { AuthService } from "@infra/libs/auth-services";
import { storage } from "@infra/libs/storage/localPersist/handler";
import { UserAccountService } from "./user-account";
import { NewsService } from "./news";
import { WatchlistService } from "./watchlist";
import { StockService } from "./stock";

const authService = new AuthService(storage);

const userAccountService = new UserAccountService({
  authService,
});

const newsService = new NewsService({
  authService,
});

const watchListService = new WatchlistService({
  authService,
});

const stockService = new StockService({
  authService,
  baseUrl: "v1/stock/",
});

export {
  authService,
  userAccountService,
  newsService,
  watchListService,
  stockService,
};
