module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:import/errors',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
    'airbnb',
    'prettier',
  ],
  ignorePatterns: [ 'node_modules/**', 'public/assets/**', 'scripts/', 'dist/**' ],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: {
    react: {
      version: 'detect',
    },
    'import/resolver': {
      node: {
        extensions: [ '.js', '.jsx' ],
      },
    },
  },
  plugins: [ 'react', 'react-refresh', 'jsx-a11y', 'import', 'css-import-order' ],
  rules: {
    'no-nested-ternary': 'off',
    'react/prop-types': 0,
    'react-refresh/only-export-components': [ 'warn', { allowConstantExport: true } ],
    'react/function-component-definition': [
      2,
      {
        namedComponents: 'arrow-function',
        unnamedComponents: 'arrow-function',
      },
    ],
    // 'space-in-parens': [ 2, 'never' ],
    // 'template-curly-spacing': [ 2, 'always' ],
    // 'array-bracket-spacing': [ 2, 'always' ],
    // 'object-curly-spacing': [ 2, 'always' ],
    // 'computed-property-spacing': [ 2, 'always' ],
    'no-multiple-empty-lines': [ 2, { max: 1, maxEOF: 0, maxBOF: 0 } ],
    'prefer-destructuring': 'off',
  },
  overrides: [
    // {
    // 	files: ['*.js', '*.jsx'],
    // 	rules: {
    // 		indent: ['error', 2],
    // 	},
    // },
    {
      files: [ 'src/redux-saga/**/*.redux.js', 'src/sportsbook-redux-saga/**/*.redux.js' ],
      rules: { 'no-param-reassign': [ 'error', { props: false } ] },
    },
    {
      files: [ 'src/redux-saga/**/*.saga.js', 'src/sportsbook-redux-saga/**/*.saga.js' ],
      rules: { 'no-use-before-define': [ 'error', { functions: false } ] },
    },
  ],
};
