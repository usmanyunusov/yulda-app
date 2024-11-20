const { getDefaultConfig } = require("expo/metro-config");
const cfg = getDefaultConfig(__dirname);

cfg.transformer.getTransformOptions = async () => ({
  transform: {
    experimentalImportSupport: true,
    nonInlinedRequires: [
      // We can remove this option and rely on the default after
      // https://github.com/facebook/metro/pull/1126 is released.
      "React",
      "react",
      "react/jsx-dev-runtime",
      "react/jsx-runtime",
      "react-native",
    ],
  },
});

module.exports = cfg;
