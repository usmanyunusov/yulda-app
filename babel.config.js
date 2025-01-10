module.exports = function (api) {
  api.cache(true);

  return {
    presets: [
      [
        "babel-preset-expo",
        {
          lazyImports: true,
        },
      ],
    ],
    plugins: [
      [
        "module-resolver",
        {
          alias: {
            "#": "./src",
            "@": "./",
          },
        },
      ],
      "react-native-reanimated/plugin",
      "effector/babel-plugin",
    ],
  };
};
