import { useCallback } from "react";
import { Linking } from "react-native";

export function useOpenLink() {
  const openLink = useCallback(async (url: string) => {
    Linking.openURL(url);
  }, []);

  return openLink;
}
