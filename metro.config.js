const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

config.resolver.extraNodeModules = new Proxy(
  {},
  {
    get: (target, name) => {
      if (name === "@") {
        return __dirname;
      }
      return null;
    },
  }
);

module.exports = withNativeWind(config, { input: "./global.css" });