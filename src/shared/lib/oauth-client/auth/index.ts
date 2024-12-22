import { ApiClient } from "../api-client";
import { EventEmitter } from "../event-emitter";
import {
  AvailableLoginMethods,
  Schema,
  SearchParams,
  StorageType,
  UserInfo,
} from "../types";
import type JWTStorage from "../jwt-storage";
import GuestiaStorage from "../guestia-storage";
import LoginWindow from "./login-window";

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

  getUserId(): string | null {
    const value = this.JWT.get()?.split(".")[1];
    return value ? JSON.parse(atob(value)).sub : null;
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
        this.authHost,
        ({ jwt, userInfo }) => {
          this.userInfo = userInfo;

          resolve({ jwt, userInfo });
        },
        reject
      );
    });
  }

  fetchJWT() {
    return new Promise<{ jwt: string | null }>((resolve) => {
      const jwt = this.JWT.get();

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
    return `${this.authClient.getApiUrl(
      `${this.authPrefix}/${method}`
    )}?${new URLSearchParams({
      uid: this.uid,
      redirect_uri: window.location.href,
      // ...params,
    }).toString()}`;
  }

  initEvents() {}
}
