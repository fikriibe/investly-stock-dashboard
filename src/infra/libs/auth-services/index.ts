import { UserAccountServiceType } from "@infra/services/user-account/type";
import { storage, LOCAL_PERSIST_KEY } from "../storage/localPersist";

type Storage = typeof storage;
export interface AuthService {
  isAuthenticated(): boolean;
  setCredential(credetial: UserAccountServiceType.UserCredential): void;
  setIsEmailVerify(status: boolean): void;
  removeCredential(): void;
  getToken(): string | null;
  getExpiredAt(): string | null;
  getRefreshToken(): string | null;
  isEmailVerify(): boolean | null;
}

export class AuthService implements AuthService {
  private _storage: Storage;
  private _token: string | null;
  private _expired_at: string | null;
  private _email_verify: boolean | null;
  public static storeKey: Record<string, keyof typeof LOCAL_PERSIST_KEY> = {
    token: "TOKEN",
    refreshToken: "REFRESH_TOKEN",
    isEmailVerif: "EMAIL_VERIFY",
    expiredToken: "EXPIRED_TOKEN",
  };

  constructor(s: Storage) {
    this._storage = s;
    this._token = null;
    this._expired_at = this.getExpiredAt() || null;
    this._email_verify = null;
    this.getToken();
  }

  public isAuthenticated(): boolean {
    if (this._token != null) {
      return true;
    }

    const token = this._storage.get(AuthService.storeKey.tokenKey);
    return token != null;
  }

  public getToken(): string {
    if (this._token != null) {
      return this._token;
    }

    return this._storage.get(AuthService.storeKey.tokenKey) ?? "";
  }

  public getExpiredAt(): string | null {
    if (this._expired_at != null) {
      return this._expired_at;
    }
    return this._storage.get(AuthService.storeKey.expiredToken) ?? "";
  }

  public isEmailVerify(): boolean {
    if (this._email_verify != null) {
      return this._email_verify;
    }
    return (
      this._storage.get(AuthService.storeKey.emailVerifyKey) !== "false" ??
      false
    );
  }

  public getRefreshToken(): string {
    return this._storage.get(AuthService.storeKey.refreshTokenKey) ?? "";
  }

  public setIsEmailVerify(status: boolean): void {
    this._email_verify = status;
    this._storage.set(AuthService.storeKey.emailVerifyKey, String(status));
  }

  public setCredential({
    access_token,
    refresh_token,
    is_email_verified,
    expired_at,
  }: UserAccountServiceType.UserCredential): void {
    this._token = access_token;
    this._email_verify = is_email_verified;
    this._expired_at = expired_at;
    this._storage.set(AuthService.storeKey.tokenKey, access_token);
    this._storage.set(AuthService.storeKey.refreshTokenKey, refresh_token);
    this._storage.set(
      AuthService.storeKey.emailVerifyKey,
      String(is_email_verified)
    );
    this._storage.set(AuthService.storeKey.expiredToken, expired_at);
  }

  public removeCredential(): void {
    this._token = null;
    this._storage.remove(AuthService.storeKey.tokenKey);
    this._storage.remove(AuthService.storeKey.refreshTokenKey);
    this._storage.remove(AuthService.storeKey.emailVerifyKey);
    this._storage.remove(AuthService.storeKey.expiredToken);
  }
}
