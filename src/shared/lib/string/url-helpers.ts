export const YULDA_APP_HOST = "https://yulda.ru";

const BSKY_TRUSTED_HOSTS = [
  "yulda\\.app",
  "yulda\\.social",
  "yulda\\.xyz",
  "yulda\\.zendesk\\.com",
  ...(__DEV__ ? ["localhost:19006", "localhost:8100"] : []),
];
