module.exports = {
  root: true,
  env: { browser: true, es2020: true, node: true },
  extends: [
    "eslint:recommended",
    "plugin:vue/vue3-recommended"
  ],
  parser: 'vue-eslint-parser',
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: "module"
  },
  rules: {
    'no-unused-vars': 'off',
    'vue/no-unused-vars': 'error',
    "vue/multi-word-component-names": "off",
    "vue/no-v-html": "off"
  }
}
