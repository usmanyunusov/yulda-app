import { EventEmitter } from "../event-emitter";

export default class LocalStorage {
  static get(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch (t) {
      return null;
    }
  }

  static set(key: string, value: string): void {
    setToLocalStorage(key, value);
  }

  static remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (t) {}
  }
}

function setToLocalStorage(key: string, value: string, lastTry = false) {
  try {
    const newVal = "object" == typeof value ? JSON.stringify(value) : value;
    localStorage.setItem(key, newVal);
  } catch (error) {
    if (lastTry) {
      console.warn("Could not set to local storage", error);
    } else {
      localStorage.clear();
      setToLocalStorage(key, value, true);
    }
  }
}
