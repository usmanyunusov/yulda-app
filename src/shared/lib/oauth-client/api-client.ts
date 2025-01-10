import JWTStorage from "./jwt-storage";

interface ApiClientParams {
  host: string;
  prefix: string;
  JWTStorage?: JWTStorage;
  onUnauthorized?(): void;
}

export class ApiClient {
  host: string;
  versionPrefix: string;
  JWT?: JWTStorage;
  onUnauthorized?: () => void;

  constructor(params: ApiClientParams) {
    if (!params.host) {
      throw new Error("Host is required");
    }

    this.host = params.host;
    this.versionPrefix = params.prefix;
    this.JWT = params.JWTStorage;
    this.onUnauthorized = params.onUnauthorized;
  }

  post<R>(url: string, params: object): Promise<R> {
    return this.send("POST", url, params);
  }

  put<R>(url: string, params: object): Promise<R> {
    return this.send("PUT", url, params);
  }

  patch<R>(url: string, params: object): Promise<R> {
    return this.send("PATCH", url, params);
  }

  get<R>(url: string, params: object): Promise<R> {
    return this.send("GET", url, params);
  }

  delete<R>(url: string, params: object): Promise<R> {
    return this.send("DELETE", url, params);
  }

  getApiUrl(url: string): string {
    return this.host + this.versionPrefix + url;
  }

  getJWT() {
    return new Promise<string | null>(async (resolve) => {
      const jwt = this.JWT ? await this.JWT.get() : null;
      resolve(jwt);
    });
  }

  send<T>(method: string, endpoint: string, options: any = {}): Promise<T> {
    return new Promise(async (resolve, reject) => {
      const url = this.getApiUrl(endpoint);
      const xhr = new XMLHttpRequest();

      xhr.open(method, url);
      xhr.setRequestHeader("Content-Type", "application/json");

      if (options.headers) {
        options.headers.forEach(([key, value]) => {
          xhr.setRequestHeader(key, value);
        });
        delete options.headers;
      }

      xhr.withCredentials = true;

      const jwt = await this.getJWT();
      if (jwt) {
        xhr.setRequestHeader("Authorization", `Bearer ${jwt}`);
      }

      xhr.onload = () => {
        if (xhr.status === 401 && this.onUnauthorized) {
          this.onUnauthorized();
        }

        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(xhr.responseText ? JSON.parse(xhr.responseText) : null);
        } else {
          reject(xhr);
        }
      };

      xhr.onerror = () => reject(xhr);

      xhr.send(JSON.stringify(options));
    });
  }

  async request<T>(
    method: string,
    endpoint: string,
    options: any = {},
    body: any = null
  ): Promise<T> {
    const url = this.getApiUrl(endpoint);
    const headers = new Headers({
      Accept: "application/json",
      "Content-Type": "application/json",
      ...options.headers,
    });

    const jwt = await this.getJWT();
    if (jwt) {
      headers.append("Authorization", `Bearer ${jwt}`);
    }

    try {
      const response = await fetch(url, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        credentials: "include",
        signal: options.signal,
        keepalive: options.keepalive,
      });

      if (response.status === 401 && this.onUnauthorized) {
        this.onUnauthorized();
      }

      if (!response.ok) {
        throw new Error(`HTTP error, status: ${response.status}`);
      }

      return response.json();
    } catch (error: any) {
      if (error.name === "AbortError") {
        throw new Error("Request aborted", error);
      }
      throw error;
    }
  }

  postRequest<T>(endpoint: string, options: object, body: any): Promise<T> {
    return this.request<T>("POST", endpoint, options, body);
  }

  putRequest<T>(endpoint: string, options: object, body: any): Promise<T> {
    return this.request<T>("PUT", endpoint, options, body);
  }

  patchRequest<T>(endpoint: string, options: object, body: any): Promise<T> {
    return this.request<T>("PATCH", endpoint, options, body);
  }

  getRequest<T>(endpoint: string, options: object): Promise<T> {
    return this.request<T>("GET", endpoint, options);
  }

  deleteRequest<T>(endpoint: string, options: object): Promise<T> {
    return this.request<T>("DELETE", endpoint, options);
  }
}
