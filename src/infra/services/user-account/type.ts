export namespace UserAccountServiceType {
  export namespace Login {
    export type Request = Record<"username" | "password", string>;
    export interface Response {}
  }
}
