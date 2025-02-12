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
  ignorePatterns: ['node_modules/**', 'public/assets/**', 'scripts/', 'dist/**'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: {
    react: {
      version: 'detect',
    },
    'import/resolver': {
      node: {
        extensions: ['.js', '.jsx'],
      },
      alias: {
        map: [
          ['@', './src'], 
          ['@assets', './src/assets/'],
          ['@stock-images', './public/assets/images/stock-images'],
          ['@page', './src/pages/'], 
          ['@component', './src/components/'],
          ['@config', './src/config'],
          ['@constants', './src/constants'],
          ['@helpers', './src/helpers'],
          ['@hooks', './src/hooks'],
          ['@json', './src/json'],
          ['@network', './src/network'],
          ['@pageLayout', './src/PageLayout'],
          ['@reduxSaga', './src/redux-saga'],
          ['@routes', './src/routes'],
          ['@store', './src/store'],
          ['@theme', './src/theme'],
          ['@translation', './src/translation'],
          ['@utils', './src/utils/'],
        ],
        extensions: ['.js', '.jsx'], // Allow these file extensions
      },
    },
  },
  plugins: ['react', 'react-refresh', 'jsx-a11y', 'import', 'css-import-order'],
  rules: {
    'no-nested-ternary': 'off',
    'react/prop-types': 0,
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    'react/function-component-definition': 'off',
    // 'space-in-parens': [ 2, 'never' ],
    // 'template-curly-spacing': [ 2, 'always' ],
    // 'array-bracket-spacing': [ 2, 'always' ],
    // 'object-curly-spacing': [ 2, 'always' ],
    // 'computed-property-spacing': [ 2, 'always' ],
    'no-multiple-empty-lines': [ 2, { max: 1, maxEOF: 0, maxBOF: 0 } ],
    'prefer-destructuring': 'off',
    'react/jsx-props-no-spreading': 'off',
    'import/no-cycle': 'off',
  },
  overrides: [
    {
      files: ['src/redux-saga/**/*.redux.js', 'src/sportsbook-redux-saga/**/*.redux.js'],
      rules: { 'no-param-reassign': ['error', { props: false }] },
    },
    {
      files: ['src/redux-saga/**/*.saga.js', 'src/sportsbook-redux-saga/**/*.saga.js'],
      rules: { 'no-use-before-define': ['error', { functions: false }] },
    },
  ],
};