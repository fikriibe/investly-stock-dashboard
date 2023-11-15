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
  private _permissions: Array<string> | null;
  public static tokenKey = "investly-backoffice-token";
  public static permissionsKey = "investly-backoffice-permissions";

  constructor(s: Storage) {
    this._storage = s;
    this._token = null;
    this._permissions = null;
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

  public getPermissions(): Array<string> {
    if (Array.isArray(this._permissions)) {
      return this._permissions;
    }

    return JSON.parse(this._storage.get(AuthService.permissionsKey) ?? "[]");
  }

  public setToken(token: string): void {
    this._token = token;
    this._storage.set(AuthService.tokenKey, token);
  }

  public setPermissions(permissions: Array<string>): void {
    this._permissions = permissions;
    this._storage.set(AuthService.permissionsKey, JSON.stringify(permissions));
  }

  public removeToken(): void {
    this._token = null;
    this._storage.remove(AuthService.tokenKey);
  }
}
