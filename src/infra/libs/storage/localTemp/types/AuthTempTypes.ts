import { UserAccountServiceType } from "@infra/services/user-account/type";

//TODO: ADJUST TYPE FOR AUTH
export interface AuthenticationState {
  isLogin: boolean;
  setIsLogin: (isLogin: boolean) => void;
  login: (token: UserAccountServiceType.UserCredential) => void;
  logout: () => void;
}
