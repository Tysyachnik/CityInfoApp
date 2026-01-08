export const storage = {
  getData<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  },

  setData(key: string, value: any) {
    localStorage.setItem(key, JSON.stringify(value));
  },
};
