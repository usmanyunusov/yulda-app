const createExpoWebpackConfigAsync = require("@expo/webpack-config");
const { withAlias } = require("@expo/webpack-config/addons");
const ReactRefreshWebpackPlugin = require("@pmmmwh/react-refresh-webpack-plugin");

module.exports = async function (env, argv) {
  let config = await createExpoWebpackConfigAsync(env, argv);

  config = withAlias(config, {
    "react-native$": "react-native-web",
    "react-native-webview": "react-native-web-webview",
  });

  if (env.mode === "development") {
    config.plugins.push(new ReactRefreshWebpackPlugin());
  } else {
    // Support static CDN for chunks
    config.output.publicPath = "auto";
  }

  return config;
};
