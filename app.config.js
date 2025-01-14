const pkg = require("./package.json");

const DARK_SPLASH_ANDROID_BACKGROUND = "#0f141b";

module.exports = function (config) {
  const VERSION = pkg.version;

  const IS_TESTFLIGHT = process.env.EXPO_PUBLIC_ENV === "testflight";
  const IS_PRODUCTION = process.env.EXPO_PUBLIC_ENV === "production";
  const IS_DEV = !IS_TESTFLIGHT || !IS_PRODUCTION;

  return {
    expo: {
      version: VERSION,
      name: "Yulda",
      slug: "yulda",
      scheme: "yulda",
      owner: "yulda-team",
      runtimeVersion: {
        policy: "appVersion",
      },
      icon: "./assets/images/icon.png",
      userInterfaceStyle: "automatic",
      primaryColor: "#1083fe",
      ios: {
        supportsTablet: true,
        bundleIdentifier: "xyz.yulda.app",
      },
      androidStatusBar: {
        barStyle: "light-content",
      },
      androidNavigationBar: {
        barStyle: "light-content",
        backgroundColor: DARK_SPLASH_ANDROID_BACKGROUND,
      },
      android: {
        package: "xyz.yulda.app",
        intentFilters: [
          {
            action: "VIEW",
            autoVerify: true,
            data: [
              {
                scheme: "https",
                host: "yulda.app",
              },
              IS_DEV && {
                scheme: "http",
                host: "localhost:19006",
              },
            ],
            category: ["BROWSABLE", "DEFAULT"],
          },
        ],
        adaptiveIcon: {
          foregroundImage: "./assets/images/adaptive-icon.png",
          backgroundColor: "#ffffff",
        },
      },
      web: {
        favicon: "./assets/images/favicon.png",
        bundler: "metro",
      },
      plugins: [
        "./plugins/withAndroidManifestPlugin.js",
        [
          "expo-splash-screen",
          {
            ios: {
              enableFullScreenImage_legacy: true,
              backgroundColor: "#ffffff",
              image: "./assets/splash.png",
              resizeMode: "cover",
              dark: {
                enableFullScreenImage_legacy: true,
                backgroundColor: "#001429",
                image: "./assets/splash-dark.png",
                resizeMode: "cover",
              },
            },
            android: {
              backgroundColor: "#0c7cff",
              image: "./assets/splash-android-icon.png",
              imageWidth: 150,
              dark: {
                backgroundColor: "#0c2a49",
                image: "./assets/splash-android-icon-dark.png",
                imageWidth: 150,
              },
            },
          },
        ],
        [
          "expo-font",
          {
            fonts: [
              "./assets/fonts/inter/InterVariable.woff2",
              "./assets/fonts/inter/InterVariable-Italic.woff2",
              // Android only
              "./assets/fonts/inter/Inter-Regular.otf",
              "./assets/fonts/inter/Inter-Italic.otf",
              "./assets/fonts/inter/Inter-SemiBold.otf",
              "./assets/fonts/inter/Inter-SemiBoldItalic.otf",
              "./assets/fonts/inter/Inter-ExtraBold.otf",
              "./assets/fonts/inter/Inter-ExtraBoldItalic.otf",
            ],
          },
        ],
        ["expo-screen-orientation", { initialOrientation: "PORTRAIT_UP" }],
        [
          "expo-location",
          {
            locationAlwaysAndWhenInUsePermission:
              "Allow $(PRODUCT_NAME) to use your location.",
          },
        ],
      ],
    },
  };
};
