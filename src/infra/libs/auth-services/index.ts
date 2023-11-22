import { storage, LOCAL_PERSIST_KEY } from "../storage/localPersist";

type Storage = typeof storage;
export interface AuthService {
  isAuthenticated(): boolean;
  getToken(): string | null;
  setToken(token: string): void;
  removeToken(): void;
  setPermissions(permissions: Array<string>): void;
  getPermissions(): Array<string>;
}

export class AuthService implements AuthService {
  private _storage: Storage;
  private _token: string | null;
  public static tokenKey: keyof typeof LOCAL_PERSIST_KEY = "TOKEN";

  constructor(s: Storage) {
    this._storage = s;
    this._token = null;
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

  public setToken(token: string): void {
    this._token = token;
    this._storage.set(AuthService.tokenKey, token);
  }

  public removeToken(): void {
    this._token = null;
    this._storage.remove(AuthService.tokenKey);
  }
}
