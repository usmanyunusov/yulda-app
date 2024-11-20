module.exports = function (config) {
  return {
    expo: {
      name: "tx",
      slug: "tx",
      version: "1.0.0",
      orientation: "portrait",
      icon: "./assets/images/icon.png",
      scheme: "myapp",
      userInterfaceStyle: "automatic",
      splash: {
        image: "./assets/images/splash.png",
        resizeMode: "contain",
        backgroundColor: "#ffffff",
      },
      ios: {
        supportsTablet: true,
      },
      android: {
        adaptiveIcon: {
          foregroundImage: "./assets/images/adaptive-icon.png",
          backgroundColor: "#ffffff",
        },
      },
      web: {
        favicon: "./assets/images/favicon.png",
        bundler: "metro",
      },
      // plugins: [
      //   [
      //     "@rnmapbox/maps",
      //     {
      //       RNMapboxMapsVersion: "11.4.0",
      //       RNMapboxMapsDownloadToken:
      //         "pk.eyJ1IjoidXNtYW55dW51c292IiwiYSI6ImNtMzc5OHdsODBkMGgybnJ4ZTl1NGRycWQifQ.lE36CiZ9JzFzc5oVTvG0Lg",
      //     },
      //   ],
      // ],
    },
  };
};
