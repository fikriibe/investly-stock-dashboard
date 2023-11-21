import { AuthService } from "@infra/libs/auth-services";
import { storage } from "@infra/libs/storage/localPersist/handler";
import { UserAccountService } from "./user-account";
import { BASE_URL } from "@infra/config";

export const authService = new AuthService(storage);

export const userAccountService = new UserAccountService({
  authService,
  baseUrl: `${BASE_URL}`,
});
