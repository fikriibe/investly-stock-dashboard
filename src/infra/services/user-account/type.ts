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
    export type Subscription = {
      is_active: boolean;
      period: "YEARLY" | "MONTHLY";
      start_date: string;
      end_date: string;
      plan: {
        code: string;
        name: string;
        description: string;
        benefit: string[] | null;
        monthly_price: number;
        yearly_price: number;
      };
    };

    export type Response = InvestlyApiResponse<{
      id: string;
      name: string;
      email: string;
      photo_profile: {
        name_display: string;
        full_path: string;
        size: number;
        mime_type: string;
      } | null;
      subscription: Subscription | null;
    }>;
  }

  export namespace UpdateProfile {
    export type Request = {
      name?: string;
      photo_profile?: File;
    };
    export type Response = InvestlyApiResponse;
  }

  export namespace Plan {
    export type Item = {
      code: "EXECUTIVE" | "BASIC" | "FREE" | "PLUS" | "ENTERPRISE";
      name: string;
      description: string;
      benefit: string[] | null;
      monthly_price: number;
      yearly_price: number;
    };
    export type Response = InvestlyApiResponse<Plan.Item[]>;
  }

  export namespace GoogleAuth {
    export type Request = {
      token: string;
    };
    export type Response = InvestlyApiResponse<UserCredential>;
  }
}
