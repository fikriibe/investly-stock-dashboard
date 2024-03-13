import { ENCRIPT_STORE_KEY } from "@infra/config";
import { LOCAL_PERSIST_KEY } from "./storeKey";
import AES from "crypto-js/aes";
import enc8 from "crypto-js/enc-utf8";

//#region storage

const INTERNAL_STORAGE =
  typeof window !== "undefined" ? window.localStorage : null;

export const storage = {
  get: (key: keyof typeof LOCAL_PERSIST_KEY): string | null => {
    if (!INTERNAL_STORAGE) {
      return null;
    }
    const data = INTERNAL_STORAGE.getItem(LOCAL_PERSIST_KEY[key]);
    if (!data) {
      return null;
    }
    return AES.decrypt(data, `${key}-${ENCRIPT_STORE_KEY}`)?.toString(enc8);
  },
  set: (key: keyof typeof LOCAL_PERSIST_KEY, value: string): void => {
    if (INTERNAL_STORAGE) {
      INTERNAL_STORAGE.setItem(
        LOCAL_PERSIST_KEY[key],
        AES.encrypt(value, `${key}-${ENCRIPT_STORE_KEY}`)?.toString()
      );
    }
  },
  remove: (key: keyof typeof LOCAL_PERSIST_KEY): void => {
    if (INTERNAL_STORAGE) {
      INTERNAL_STORAGE.removeItem(LOCAL_PERSIST_KEY[key]);
    }
  },
  clear: (): void => {
    if (INTERNAL_STORAGE) {
      INTERNAL_STORAGE.clear();
    }
  },
};
//#endregion

//#region session
export const setSessionData = (
  key: keyof typeof LOCAL_PERSIST_KEY,
  value: any
) => {
  sessionStorage.setItem(
    LOCAL_PERSIST_KEY[key],
    AES.encrypt(value, `${key}-${ENCRIPT_STORE_KEY}`)?.toString()
  );
};

export const getSessionData = (key: keyof typeof LOCAL_PERSIST_KEY) => {
  const data = sessionStorage.getItem(LOCAL_PERSIST_KEY[key]);
  if (!data) {
    return "";
  }
  return AES.decrypt(data, `${key}-${ENCRIPT_STORE_KEY}`)?.toString(enc8);
};

export const deleteSessionData = (key: keyof typeof LOCAL_PERSIST_KEY) =>
  sessionStorage.removeItem(LOCAL_PERSIST_KEY[key]);
//#endregion
