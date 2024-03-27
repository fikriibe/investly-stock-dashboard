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
      params: UserAccountServiceType.Verification.Request
    ): Promise<UserAccountServiceType.Verification.Response> =>
      this.get("v1/email/verify", { params })
  );
  resend = this.withQuery(
    "resend-verification-email",
    (): Promise<UserAccountServiceType.ResendVerification.Response> =>
      this.post("v1/email/resend")
  );
  profile = this.withQuery(
    "profile",
    (): Promise<UserAccountServiceType.Profile.Response> =>
      this.get("v1/profile")
  );
  plan = this.withQuery(
    "plan",
    (): Promise<UserAccountServiceType.Plan.Response> =>
      this.get("v1/subscription-plan")
  );
  googleAuth = this.withQuery(
    "google-auth",
    (
      params: UserAccountServiceType.GoogleAuth.Request
    ): Promise<UserAccountServiceType.GoogleAuth.Response> =>
      this.post("v1/login/google", params)
  );
}
