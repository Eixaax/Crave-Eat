module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
    ],
    plugins: [
      "react-native-reanimated/plugin",
      [
        "module-resolver",
        {
          root: ["."],
          alias: {
            "@components": "./src/components",
            "@screens":    "./src/screens",
            "@navigation": "./src/navigation",
            "@store":      "./src/store",
            "@hooks":      "./src/hooks",
            "@services":   "./src/services",
            "@utils":      "./src/utils",
            "@constants":  "./src/constants",
            "@assets":     "./assets",
          },
        },
      ],
    ],
  };
};