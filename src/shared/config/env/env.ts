import { Platform } from "react-native";

export const DISPETCHER_API_URL =
  Platform.OS === "android"
    ? "http://10.0.2.2:8082"
    : "https://dispatcher.yulda.localhost";
