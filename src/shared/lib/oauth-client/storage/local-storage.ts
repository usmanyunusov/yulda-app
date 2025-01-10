import storage from "@react-native-async-storage/async-storage";

export default class LocalStorage {
  static async get(key: string): Promise<string | null> {
    try {
      return await storage.getItem(key);
    } catch (t) {
      return null;
    }
  }

  static async set(key: string, value: string): Promise<void> {
    await storage.setItem(key, value);
  }

  static async remove(key: string): Promise<void> {
    try {
      await storage.removeItem(key);
    } catch (t) {}
  }
}

async function setToStorage(key: string, value: string, lastTry = false) {
  try {
    const newVal = "object" == typeof value ? JSON.stringify(value) : value;
    await storage.setItem(key, newVal);
  } catch (error) {
    if (lastTry) {
      console.warn("Could not set to local storage", error);
    } else {
      await storage.clear();
      await setToStorage(key, value, true);
    }
  }
}
