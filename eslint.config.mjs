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
  {
    // TypeScript already checks these, and eslint-plugin-import misreads
    // some packages' type exports (e.g. expo-notifications' AndroidImportance).
    // https://typescript-eslint.io/troubleshooting/typed-linting/performance/#eslint-plugin-import
    files: ["**/*.ts", "**/*.tsx"],
    rules: {
      "import/namespace": "off",
      "import/named": "off",
      "import/default": "off",
    },
  },
  { ignores: ["dist/*", ".expo/*", "node_modules/*"] },
];
