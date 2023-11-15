const INTERNAL_STORAGE =
  typeof window !== "undefined" ? window.localStorage : null;

export const storage = {
  get: (key: string): string | null => {
    if (INTERNAL_STORAGE) {
      return INTERNAL_STORAGE.getItem(key);
    } else {
      return null;
    }
  },
  set: (key: string, value: string): void => {
    if (INTERNAL_STORAGE) {
      INTERNAL_STORAGE.setItem(key, value);
    }
  },
  remove: (key: string): void => {
    if (INTERNAL_STORAGE) {
      INTERNAL_STORAGE.removeItem(key);
    }
  },
  clear: (): void => {
    if (INTERNAL_STORAGE) {
      INTERNAL_STORAGE.clear();
    }
  },
};
