import { OptionalParams } from "./types";

// const HOST = "https://auth.yulda.ru";
const HOST = "https://auth.yulda.localhost";
// const AUTH_HOST = "https://auth.yulda.ru";
const AUTH_HOST = "https://auth.yulda.localhost";
const API_VERSION = 1;

export const DEFAULT_PARAMS: OptionalParams = {
  host: HOST,
  authHost: AUTH_HOST,
  apiVersion: API_VERSION,
  storageProvider: "cookie",
  userSettingsSchema: {},
  cookieDomain: "",
};

export const POPUP_OPTIONS = [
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

export const CHECK_AUTH_WINDOW_INTERVAL = 300;
