module.exports = {
  root: true,
  extends: ['@react-native'],
  rules: {
    // Warn if you forget a key prop
    'react/jsx-key': 'warn',

    // Warn on unused variables
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],

    // No console.log in production code
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  },
};