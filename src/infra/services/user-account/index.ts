import { HttpBaseClient } from "@infra/libs/http-base-service";
import { UserAccountServiceType } from "./type";

export class UserAccountService extends HttpBaseClient {
  login = this.withQuery(
    "login",
    (
      body: UserAccountServiceType.Login.Request
    ): Promise<UserAccountServiceType.Login.Response> => {
      return this.post("v1/login", body);
    }
  );
  register = this.withQuery(
    "register",
    (
      body: UserAccountServiceType.Register.Request
    ): Promise<UserAccountServiceType.Register.Response> =>
      this.post("v1/register", body)
  );
  verification = this.withQuery(
    "verification-email",
    (
      body: UserAccountServiceType.Verification.Request
    ): Promise<UserAccountServiceType.Verification.Response> =>
      this.post("v1/email/verify", body)
  );
}
