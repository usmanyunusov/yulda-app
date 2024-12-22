//@ts-ignore
import OatmealCookie from "oatmeal-cookie";

import { CookieSchema } from "../types";

export default class Cookie {
  static get(key: string): string | null {
    try {
      return OatmealCookie.get(key);
    } catch (t) {
      return null;
    }
  }

  static set(key: string, value: string, schemaParams: CookieSchema): void {
    try {
      const { expires = 1 / 0, domain, path = "/" } = schemaParams;

      OatmealCookie.set(key, value, {
        expires,
        domain,
        path,
      });
    } catch (t) {
      console.error(t);
    }
  }

  static remove(key: string): void {
    OatmealCookie.expire(key, {
      path: "/",
    });
  }
}
