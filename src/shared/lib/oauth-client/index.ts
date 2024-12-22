import { ApiClient } from "./api-client";
import { OAuth } from "./auth";
import { DEFAULT_PARAMS } from "./constants";
import { EventEmitter } from "./event-emitter";
import JWTStorage from "./jwt-storage";
import {
  AvailableLoginMethods,
  OptionalParams,
  Params,
  RequiredParams,
} from "./types";

export type { AvailableLoginMethods };
export class AuthClient extends EventEmitter {
  params: Params;
  apiClient: ApiClient;
  JWT: JWTStorage;
  doJWTRequest = true;
  oauth: OAuth;

  static buildParams(params: RequiredParams & Partial<OptionalParams>): Params {
    return {
      ...DEFAULT_PARAMS,
      ...params,
    };
  }

  constructor(params: RequiredParams & Partial<OptionalParams>) {
    super();
    this.JWT = new JWTStorage();
    this.params = AuthClient.buildParams(params);

    this.apiClient = new ApiClient({
      JWTStorage: this.JWT,
      host: this.params.host,
      prefix: `/api/v${this.params.apiVersion}`,
      onUnauthorized: () => this.JWT.remove(),
    });

    this.oauth = new OAuth(this.apiClient, this.JWT, {
      authHost: this.params.authHost,
      authVersion: this.params.apiVersion,
      uid: this.params.uid,
      storage: this.params.storageProvider,
      userSettingsSchema: this.params.userSettingsSchema,
    });

    this.initEvents();
  }

  authorize() {
    return new Promise<{ jwt: string | null }>((resolve) => {
      this.oauth.init().then((res) => {
        if (res.jwt) {
          this.JWT.set(res.jwt);
        } else {
          this.JWT.remove();
        }

        resolve({ jwt: res.jwt });
      });
    });
  }

  login(method: AvailableLoginMethods) {
    return new Promise((resolve, reject) => {
      this.oauth
        .login(method)
        .then(({ jwt }) => {
          this.afterLogin(jwt).then(() => resolve({ jwt }));
        })
        .catch(reject);
    });
  }

  reset() {}

  logout() {}

  getJWT() {
    return this.JWT.get();
  }

  forceSetJWT(value: string | null) {
    this.JWT.set(value);
  }

  afterLogin(jwt: string) {
    return new Promise(() => {
      this.JWT.set(jwt);
    });
  }

  async initEvents() {
    this.JWT.on("set", (jwt: string) => this.emit("jwt_changed", jwt));
    this.JWT.on("remove", () => this.emit("jwt_changed", null));

    const jwt = this.getJWT();
    this.emit("jwt_changed", jwt);
  }
}
