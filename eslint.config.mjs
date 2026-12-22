import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@next/next/no-img-element": "off",
      "@typescript-eslint/no-unused-vars": "warn",
      "@next/next/no-css-tags": "off",
      "@typescript-eslint/no-unused-expressions": "off",
    },
  },
  {
    ignores: [".next/**", "out/**", "docs/**"],
  },
];

export default eslintConfig;
