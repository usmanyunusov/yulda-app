import { type EmitterSubscription } from "react-native";
import * as WebBrowser from "expo-web-browser";
import * as Linking from "expo-linking";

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
  // authWindow: Window | null;
  authUrl: string;
  onSuccess: (data: LoginData) => void;
  onError: (error: any) => void;
  // authHost: string;
  interval?: NodeJS.Timeout;
  linkSubscription?: EmitterSubscription;
  // handleAuthMessage: (event: MessageEvent) => void;

  constructor(
    authUrl: string,
    // authHost: string,
    onSuccess: (data: LoginData) => void,
    onError: (error: any) => void
  ) {
    // this.handleAuthMessage = (event) => {
    //   const messageData = event.data;

    //   if (event.origin === this.authHost) {
    //     if (messageData.jwt && messageData.userInfo) {
    //       this.onSuccess({
    //         jwt: messageData.jwt,
    //         userInfo: messageData.userInfo,
    //       });
    //     } else {
    //       this.onError({
    //         error: messageData.error ?? "",
    //         error_message: messageData.error_message ?? "",
    //       });
    //     }

    //     this.authWindow?.close();
    //     this.cleanup();
    //   }
    // };

    // this.authWindow = window.open(url, "myOAuth", windowSettings);
    // this.authHost = authHost;
    this.authUrl = authUrl;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.startAuthFlow();

    // if (this.authWindow) {
    //   this.windowObserver();
    // } else {
    //   this.onError({
    //     error: "Can't create auth window",
    //     error_message: "Can't create auth window",
    //   });
    // }
  }

  async startAuthFlow() {
    const redirectUri = Linking.createURL("/callback");

    console.log(redirectUri);

    this.linkSubscription = Linking.addEventListener(
      "url",
      this.handleAuthMessage.bind(this)
    );

    const result = await WebBrowser.openAuthSessionAsync(
      this.authUrl,
      redirectUri
    );

    if (result.type === "cancel") {
      this.onError({
        error: "Auth process was cancelled",
        error_message: "The user closed the auth session",
      });
      this.cleanup();
    }
  }

  handleAuthMessage(event: Linking.EventType) {
    const data = Linking.parse(event.url);

    if (data.queryParams?.jwt) {
      this.onSuccess({
        jwt: data.queryParams.jwt as string,
        userInfo: {
          name: "asd",
        },
      });
    } else {
      this.onError({
        error: data.queryParams?.error || "Unknown error",
        error_message:
          data.queryParams?.error_message || "Unknown error occurred",
      });
    }

    this.cleanup();
  }

  cleanup(): void {
    this.linkSubscription?.remove();

    if (this.interval) {
      clearInterval(this.interval);
    }
  }
}
