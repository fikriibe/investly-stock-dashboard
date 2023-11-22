import { HttpBaseClient } from "@infra/libs/http-base-service";
import { UserAccountServiceType } from "./type";

export class UserAccountService extends HttpBaseClient {
  login = this.withQuery(
    "login",
    (
      body: UserAccountServiceType.Login.Request
    ): Promise<UserAccountServiceType.Login.Response> => {
      return this.post("/login", body);
    }
  );
}
