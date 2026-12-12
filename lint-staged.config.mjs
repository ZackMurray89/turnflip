export default {
  "*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}": [
    "eslint --fix --max-warnings 0 --no-warn-ignored",
    "prettier --write",
  ],
  "*.{json,jsonc,css,scss,md,mdx,yml,yaml,html}": ["prettier --write"],
};
