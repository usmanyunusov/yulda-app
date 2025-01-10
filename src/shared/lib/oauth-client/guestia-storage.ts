import Cookie from "./storage/cookie";
import LocalStorage from "./storage/local-storage";
import { StorageType, Schema } from "./types";

export default class GuestiaStorage {
  providers: {
    cookie: typeof Cookie;
    localStorage: typeof LocalStorage;
    none: "none";
  };
  defaultStorage: typeof Cookie | typeof LocalStorage | "none";
  schema: Schema;

  constructor(type: StorageType, schema: Schema) {
    this.providers = {
      cookie: Cookie,
      localStorage: LocalStorage,
      none: "none",
    };

    switch (type) {
      case "cookie":
        this.defaultStorage = Cookie;
        break;
      case "localStorage":
        this.defaultStorage = LocalStorage;
        break;
      case "none":
        this.defaultStorage = "none";
        break;
      default:
        throw new Error(`Not supported storage ${type}`);
    }

    this.schema = schema;
  }

  async get(key: string): Promise<any> {
    const storage = this.getStorage(key);

    if (storage === "none") return null;
    return this.getValue(await storage.get(key));
  }

  async set(key: string, value: any): Promise<void> {
    let newValue = value;

    if (typeof newValue === "boolean") {
      newValue = String(newValue);
    }

    if (typeof newValue === "object") {
      try {
        newValue = JSON.stringify(newValue);
      } catch {
        return;
      }
    }

    if (typeof newValue !== "string") {
      return;
    }

    const storage = this.getStorage(key);
    if (storage === "none") {
      return;
    }

    const schema = this.schema[storage.toString()] || {};
    storage.set(key, newValue, schema);
  }

  remove(key: string): void {
    const storage = this.getStorage(key);

    if (storage !== "none") {
      storage.remove(key);
    }
  }

  keys(): string[] {
    return Object.keys(this.schema);
  }

  getStorage(key: string): typeof LocalStorage | typeof Cookie | "none" {
    const schema = this.schema[key] || {
      storageProvider: null,
    };

    return schema.storageProvider
      ? this.providers[schema.storageProvider]
      : this.defaultStorage;
  }

  getValue(value: string | null) {
    if ("true" === value) return true;
    if ("false" === value) return false;
    if ("string" == typeof value) {
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    }
  }
}
