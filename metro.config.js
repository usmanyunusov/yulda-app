const { getDefaultConfig } = require("expo/metro-config");
const cfg = getDefaultConfig(__dirname);

cfg.resolver.sourceExts = process.env.RN_SRC_EXT
  ? process.env.RN_SRC_EXT.split(",").concat(cfg.resolver.sourceExts)
  : cfg.resolver.sourceExts;

if (cfg.resolver.resolveRequest) {
  throw Error("Update this override because it is conflicting now.");
}

cfg.resolver.assetExts = [...cfg.resolver.assetExts, "woff2"];

cfg.transformer.getTransformOptions = async () => ({
  transform: {
    experimentalImportSupport: true,
    // inlineRequires: true,
    nonInlinedRequires: [
      // We can remove this option and rely on the default after
      // https://github.com/facebook/metro/pull/1126 is released.
      "React",
      "react",
      "react-compiler-runtime",
      "react/jsx-dev-runtime",
      "react/jsx-runtime",
      "react-native",
    ],
  },
});

module.exports = cfg;
