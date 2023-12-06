import { UserAccountServiceType } from "@infra/services/user-account/type";
import { storage, LOCAL_PERSIST_KEY } from "../storage/localPersist";

type Storage = typeof storage;
export interface AuthService {
  isAuthenticated(): boolean;
  setCredential(credetial: UserAccountServiceType.UserCredential): void;
  setIsEmailVerify(status: boolean): void;
  removeCredential(): void;
  getToken(): string | null;
  getRefreshToken(): string | null;
  isEmailVerify(): boolean | null;
}

export class AuthService implements AuthService {
  private _storage: Storage;
  private _token: string | null;
  private _email_verify: boolean | null;
  public static tokenKey: keyof typeof LOCAL_PERSIST_KEY = "TOKEN";
  public static refreshTokenKey: keyof typeof LOCAL_PERSIST_KEY =
    "REFRESH_TOKEN";
  public static emailVerifyKey: keyof typeof LOCAL_PERSIST_KEY = "EMAIL_VERIFY";

  constructor(s: Storage) {
    this._storage = s;
    this._token = null;
    this._email_verify = null;
    this.getToken();
  }

  public isAuthenticated(): boolean {
    if (this._token != null) {
      return true;
    }

    const token = this._storage.get(AuthService.tokenKey);
    return token != null;
  }

  public getToken(): string {
    if (this._token != null) {
      return this._token;
    }

    return this._storage.get(AuthService.tokenKey) ?? "";
  }

  public isEmailVerify(): boolean {
    if (this._email_verify != null) {
      return this._email_verify;
    }
    return this._storage.get(AuthService.emailVerifyKey) !== "false" ?? false;
  }

  public getRefreshToken(): string {
    return this._storage.get(AuthService.refreshTokenKey) ?? "";
  }

  public setIsEmailVerify(status: boolean): void {
    this._email_verify = status;
    this._storage.set(AuthService.emailVerifyKey, String(status));
  }

  public setCredential({
    access_token,
    refresh_token,
    is_email_verified,
  }: UserAccountServiceType.UserCredential): void {
    this._token = access_token;
    this._email_verify = is_email_verified;
    this._storage.set(AuthService.tokenKey, access_token);
    this._storage.set(AuthService.refreshTokenKey, refresh_token);
    this._storage.set(AuthService.emailVerifyKey, String(is_email_verified));
  }

  public removeCredential(): void {
    this._token = null;
    this._storage.remove(AuthService.tokenKey);
    this._storage.remove(AuthService.refreshTokenKey);
    this._storage.remove(AuthService.emailVerifyKey);
  }
}
