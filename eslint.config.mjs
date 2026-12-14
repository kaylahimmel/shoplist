// https://docs.expo.dev/guides/using-eslint/
import expoConfig from "eslint-config-expo/flat.js";
import prettierRecommended from "eslint-plugin-prettier/recommended";
import reactNative from "eslint-plugin-react-native";

export default [
  ...expoConfig,
  prettierRecommended,
  {
    plugins: { "react-native": reactNative },
    rules: {
      "prettier/prettier": "error",
      "react-native/no-unused-styles": "error",
    },
  },
  { ignores: ["dist/*", ".expo/*", "node_modules/*"] },
];
