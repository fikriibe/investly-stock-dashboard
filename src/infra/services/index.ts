import { AuthService } from "@infra/libs/auth-services";
import { storage } from "@infra/libs/storage/localPersist/handler";
import { UserAccountService } from "./user-account";

export const authService = new AuthService(storage);

export const userAccountService = new UserAccountService({
  authService,
});
