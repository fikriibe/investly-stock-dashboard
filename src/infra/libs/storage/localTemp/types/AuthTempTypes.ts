//TODO: ADJUST TYPE FOR AUTH
export interface AuthenticationState {
  isLogin: boolean;
  setIsLogin: (isLogin: boolean) => void;
  login: (token: string) => void;
  logout: () => void;
}
