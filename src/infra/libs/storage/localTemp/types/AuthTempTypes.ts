//TODO: ADJUST TYPE FOR AUTH
export interface AuthenticationState {
  credentials: AuthenticationCredentialsInterface | null;
  user: any;
  setCredentials: (credentials: AuthenticationCredentialsInterface) => void;
  setUser: (user: any) => void;
  userLogout: () => void;
}

export interface AuthenticationCredentialsInterface {
  access_token?: string;
  refresh_token?: string;
  expired_at?: string | Date;
}
