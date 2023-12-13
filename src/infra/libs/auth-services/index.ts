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
  private _credential: UserAccountServiceType.UserCredential | null;
  public static credentialKey: keyof typeof LOCAL_PERSIST_KEY = "CREDENTIAL";

  constructor(s: Storage) {
    this._storage = s;
    this._credential = this._getcCedential() || null;
    this.getToken();
  }

  public isAuthenticated(): boolean {
    return !!this.getToken();
  }

  public getToken(): string {
    if (this._credential != null) {
      return this._credential.access_token;
    }
    return this._getcCedential()?.access_token ?? "";
  }

  public getExpiredAt(): string | null {
    if (this._credential != null) {
      return this._credential.expired_at;
    }
    return this._getcCedential()?.expired_at ?? "";
  }

  public isEmailVerify(): boolean {
    if (this._credential != null) {
      return this._credential.is_email_verified;
    }
    return this._getcCedential()?.is_email_verified ?? false;
  }

  public getRefreshToken(): string {
    if (this._credential != null) {
      return this._credential.refresh_token;
    }
    return this._getcCedential()?.refresh_token ?? "";
  }

  private _getcCedential() {
    return JSON.parse(
      String(this._storage.get(AuthService.credentialKey))
    ) as UserAccountServiceType.UserCredential;
  }

  public setIsEmailVerify(status: boolean): void {
    this._credential = {
      ...(this._credential as UserAccountServiceType.UserCredential),
      is_email_verified: status,
    };
    this._storage.set(
      AuthService.credentialKey,
      JSON.stringify(this._credential)
    );
  }

  public setCredential(
    newCredential: UserAccountServiceType.UserCredential
  ): void {
    this._credential = newCredential;
    this._storage.set(
      AuthService.credentialKey,
      JSON.stringify(this._credential)
    );
  }

  public removeCredential(): void {
    this._credential = null;
    this._storage.remove(AuthService.credentialKey);
  }
}
