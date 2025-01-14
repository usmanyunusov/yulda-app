import { Platform } from "react-native";
import { isNative } from "#/shared/lib/detection";

export const DISPETCHER_API_URL =
  Platform.OS === "android"
    ? "http://10.0.2.2:8082"
    : "https://dispatcher.yulda.localhost";

export const AUTH_REDIRECT_URL = isNative
  ? "yulda:///callback"
  : "http://localhost:8081";
