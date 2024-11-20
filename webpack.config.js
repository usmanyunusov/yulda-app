const createExpoWebpackConfigAsync = require("@expo/webpack-config");
const { withAlias } = require("@expo/webpack-config/addons");

module.exports = async function (env, argv) {
  let config = await createExpoWebpackConfigAsync(env, argv);

  config = withAlias(config, {
    "react-native$": "react-native-web",
    "react-native-webview": "react-native-web-webview",
  });

  return config;
};
