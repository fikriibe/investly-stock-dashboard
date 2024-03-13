import { InvestlyApiResponse } from "@type/api";

export namespace UserAccountServiceType {
  export interface UserCredential {
    access_token: string;
    refresh_token: string;
    expired_at: string;
    is_email_verified: boolean;
  }
  export namespace Login {
    export type Request = Record<"email" | "password", string>;
    export type Response = InvestlyApiResponse<UserCredential>;
  }

  export namespace Register {
    export type Request = Record<"name" | "email" | "password", string>;
    export type Response = InvestlyApiResponse<UserCredential>;
  }

  export namespace Verification {
    export type Request = Record<"hash" | "user_id" | "token", string>;
    export type Response = InvestlyApiResponse;
  }

  export namespace ResendVerification {
    export type Response = InvestlyApiResponse;
  }

  export namespace Profile {
    export type Response = InvestlyApiResponse<{
      id: string;
      name: string;
      email: string;
    }>;
  }
}
