import { AuthService } from "@infra/libs/auth-services";
import { storage } from "@infra/libs/storage/localPersist/handler";
import { UserAccountService } from "./user-account";
import { NewsService } from "./news";

const authService = new AuthService(storage);

const userAccountService = new UserAccountService({
  authService,
});

const newsService = new NewsService({
  authService,
});

export { authService, userAccountService, newsService };
