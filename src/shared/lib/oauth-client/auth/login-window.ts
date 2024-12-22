import { CHECK_AUTH_WINDOW_INTERVAL } from "../constants";
import { UserInfo } from "../types";

interface LoginData {
  jwt: string;
  userInfo: UserInfo;
}

const windowSettings = [
  "width=800",
  "height=600",
  "resizable=no",
  "scrollbars=no",
  "status=no",
  "menubar=no",
  "toolbar=no",
  "location=no",
  "directories=no",
].join(",");

export default class LoginWindow {
  authWindow: Window | null;
  onSuccess: (data: LoginData) => void;
  onError: (error: any) => void;
  authHost: string;
  interval?: NodeJS.Timeout;
  handleAuthMessage: (event: MessageEvent) => void;

  constructor(
    url: string,
    authHost: string,
    onSuccess: (data: LoginData) => void,
    onError: (error: any) => void
  ) {
    this.handleAuthMessage = (event) => {
      const messageData = event.data;

      if (event.origin === this.authHost) {
        if (messageData.jwt && messageData.profile) {
          this.onSuccess({
            jwt: messageData.jwt,
            userInfo: messageData.profile,
          });
        } else {
          this.onError({
            error: messageData.error ?? "",
            error_message: messageData.error_message ?? "",
          });
        }

        this.authWindow?.close();
        this.cleanup();
      }
    };

    this.authWindow = window.open(url, "myOAuth", windowSettings);
    this.authHost = authHost;
    this.onSuccess = onSuccess;
    this.onError = onError;

    if (this.authWindow) {
      this.windowObserver();
    } else {
      this.onError({
        error: "Can't create auth window",
        error_message: "Can't create auth window",
      });
    }
  }
  windowObserver(): void {
    window.addEventListener("message", this.handleAuthMessage);

    this.interval = setInterval(() => {
      if (this.authHost.closed) {
        this.onError({
          error: "Auth window closed by user",
          error_message: "Auth window closed by user",
        });
        this.cleanup();
      }
    }, CHECK_AUTH_WINDOW_INTERVAL);
  }

  cleanup(): void {
    window.removeEventListener("message", this.handleAuthMessage);
    clearInterval(this.interval);
  }
}
