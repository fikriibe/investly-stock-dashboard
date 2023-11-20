import { ENCRIPT_STORE_KEY } from "@infra/config";
import { LOCAL_PERSIST_KEY } from "./storeKey";
import AES from "crypto-js/aes";
import enc8 from "crypto-js/enc-utf8";

export const setPersistData = (
  key: keyof typeof LOCAL_PERSIST_KEY,
  value: string
) => {
  if (!LOCAL_PERSIST_KEY[key]) {
    throw new Error("LOCAL_PERSIST_KEY: not found");
  }
  localStorage.setItem(
    LOCAL_PERSIST_KEY[key],
    AES.encrypt(value, `${key}-${ENCRIPT_STORE_KEY}`).toString()
  );
};

export const getPersistData = (key: keyof typeof LOCAL_PERSIST_KEY) => {
  const data = localStorage.getItem(LOCAL_PERSIST_KEY[key]);
  if (!data) {
    return "";
  }
  return AES.decrypt(data, `${key}-${ENCRIPT_STORE_KEY}`).toString(enc8);
};

export const deletePersistData = (key: keyof typeof LOCAL_PERSIST_KEY) =>
  localStorage.removeItem(LOCAL_PERSIST_KEY[key]);

export const setSessionData = (
  key: keyof typeof LOCAL_PERSIST_KEY,
  value: any
) => {
  sessionStorage.setItem(
    LOCAL_PERSIST_KEY[key],
    AES.encrypt(value, `${key}-${ENCRIPT_STORE_KEY}`).toString()
  );
};

export const getSessionData = (key: keyof typeof LOCAL_PERSIST_KEY) => {
  const data = sessionStorage.getItem(LOCAL_PERSIST_KEY[key]);
  if (!data) {
    return "";
  }
  return AES.decrypt(data, `${key}-${ENCRIPT_STORE_KEY}`).toString(enc8);
};

export const deleteSessionData = (key: keyof typeof LOCAL_PERSIST_KEY) =>
  sessionStorage.removeItem(LOCAL_PERSIST_KEY[key]);
