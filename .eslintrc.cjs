module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',

  parserOptions: {
    project: './tsconfig.json',
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },

  env: {
    browser: true,
    node: true,
    es2021: true,
  },

  extends: ['airbnb', 'airbnb-typescript', 'airbnb/hooks'],

  settings: {
    react: { version: 'detect' },
    'import/resolver': {
      typescript: {},
      node: {
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
      },
    },
  },

  rules: {
    'linebreak-style': 'off',

    'react/react-in-jsx-scope': 'off',
    'import/extensions': 'off',
    'import/prefer-default-export': 'off',
  },

  overrides: [
    {
      files: ['*.ts', '*.tsx'],
      rules: {
        'react/require-default-props': 'off',
      },
    },
  ],
};
