import { AuthService } from "@infra/libs/auth-services";
import { storage } from "@infra/libs/storage/localPersist/handler";
import { UserAccountService } from "./user-account";
import { StockService } from "./stock";

export const authService = new AuthService(storage);

export const userAccountService = new UserAccountService({
  authService,
});

export const stockService = new StockService({
  authService,
  baseUrl: "v1/stock/",
});
