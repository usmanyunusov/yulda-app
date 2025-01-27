import { AUTH_REDIRECT_URL } from "#/shared/config/env/env";

import { ApiClient } from "../api-client";
import { AvailableLoginMethods, Schema, StorageType, UserInfo } from "../types";
import JWTStorage from "../jwt-storage";
import GuestiaStorage from "../guestia-storage";
import LoginWindow from "./login-window";
import EventEmitter from "../event-emitter";

interface AuthParams {
  authHost: string;
  uid: string;
  authVersion: number;
  storage: StorageType;
  userSettingsSchema: Schema;
}

export class OAuth extends EventEmitter {
  authClient: ApiClient;
  authHost: string;
  authPrefix: string;
  apiPrefix: string;
  uid: string;
  apiClient: ApiClient;
  storage: GuestiaStorage;
  JWT: JWTStorage;
  authWindow: any;
  userInfo: UserInfo | null;
  userSettings: any = {};
  localSettings: any = {};

  constructor(apiClient: ApiClient, JWT: JWTStorage, params: AuthParams) {
    super();

    this.authClient = new ApiClient({
      JWTStorage: JWT,
      host: params.authHost,
      prefix: "",
    });
    this.authHost = params.authHost;
    this.authPrefix = `/auth/v${params.authVersion}`;
    this.apiPrefix = `/api/v${params.authVersion}`;
    this.uid = params.uid;
    this.apiClient = apiClient;
    this.JWT = JWT;
    this.storage = new GuestiaStorage(
      params.storage,
      params.userSettingsSchema
    );
    this.userInfo = null;

    this.initEvents();
  }

  init() {
    return this.fetchJWT();
  }

  getUserId() {
    return new Promise<string | null>(async (resolve) => {
      const jwt = await this.JWT.get();
      const value = jwt ? jwt.split(".")[1] : null;

      resolve(value ? JSON.parse(atob(value)).sub : null);
    });
  }

  login(method: AvailableLoginMethods) {
    return new Promise<{
      jwt: string;
      userInfo: UserInfo;
    }>((resolve, reject) => {
      if (!method) {
        new Error("login method cannot be null");
        return;
      }

      const loginUrl = this.getLoginUrl(method);

      new LoginWindow(
        loginUrl,
        // this.authHost,
        ({ jwt, userInfo }) => {
          this.userInfo = userInfo;
          resolve({ jwt, userInfo });
        },
        reject
      );
    });
  }

  logout() {
    return new Promise((resolve, reject) => {
      this.authClient
        .delete(`${this.authPrefix}/logout`, {})
        .then(() => {
          this.resetUser();
          resolve("ok");
        })
        .catch(reject);
    });
  }

  fetchJWT() {
    return new Promise<{ jwt: string | null }>(async (resolve) => {
      const jwt = await this.JWT.get();

      if (jwt) {
        resolve({ jwt });
      } else {
        this.fetchJWTRequest().then(resolve).catch(resolve);
      }
    });
  }

  userAgentInfo() {
    return `uid=${encodeURIComponent(
      this.uid
    )}&redirect_uri=${encodeURIComponent(window.location.href)}`;
  }

  fetchJWTRequest() {
    return new Promise<{ jwt: string | null }>((resolve) => {
      const url = `${this.apiPrefix}/jwt?${this.userAgentInfo()}`;

      this.authClient
        .get<{ jwt?: string }>(url, {})
        .then((data) => {
          data && data.jwt
            ? resolve({ jwt: data.jwt })
            : resolve({ jwt: null });
        })
        .catch(() => {
          resolve({ jwt: null });
        });
    });
  }

  getLoginUrl(method: AvailableLoginMethods) {
    try {
      return `${this.authClient.getApiUrl(
        `${this.authPrefix}/${method}`
      )}?${new URLSearchParams({
        uid: this.uid,
        redirect_uri: AUTH_REDIRECT_URL,
        // ...params,
      }).toString()}`;
    } catch (err) {
      console.error(err);
      return "";
    }
  }

  setUser(userInfo: UserInfo) {
    this.userInfo = userInfo;

    this.emit("user_data_changed", this.userInfo);
  }

  createUserCar(params: { carInfo: string; carNumber?: string }) {
    return new Promise<UserInfo>(async (resolve, reject) => {
      return this.apiClient
        .post<{ item: UserInfo }>("/user-info/car", {
          car_info: params.carInfo || null,
          car_number: params.carNumber || null,
        })
        .then((data) => {
          this.setUser(data.item);
          resolve(data.item);
        })
        .catch(reject);
    });
  }

  deleteUserCar() {
    return new Promise<UserInfo>(async (resolve, reject) => {
      return this.apiClient
        .post<{ item: UserInfo }>(`/user-info/car/${this.userInfo?.id}`, {})
        .then((data) => {
          this.setUser(data.item);
          resolve(data.item);
        })
        .catch(reject);
    });
  }

  toggleUserIsDriver(type: "passenger" | "driver") {
    return new Promise<UserInfo>(async (resolve, reject) => {
      return this.apiClient
        .get<{ item: UserInfo }>(`/user-info/driver?type=${type}`, {})
        .then((data) => {
          this.setUser(data.item);
          resolve(data.item);
        })
        .catch(reject);
    });
  }

  fetchUserData() {
    return this.fetchUserInfo();
  }

  fetchUserInfo() {
    return new Promise<UserInfo>(async (resolve, reject) => {
      const hasJWT = await this.JWT.get();

      if (hasJWT) {
        this.apiClient
          .get<{ user: UserInfo }>("/user-info", {
            headers: ["Cache-Control", "no-cache, no-store, must-revalidate"],
          })
          .then((data) => {
            this.setUser(data.user);
            resolve(data.user);
          })
          .catch(reject);
      } else {
        reject(new Error("User is not authorized"));
      }
    });
  }

  resetUser() {
    this.JWT.remove();
    this.userInfo = null;
    this.userSettings = {};
  }

  initEvents() {}
}
