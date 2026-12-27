module.exports = {
  preset: '@react-native/jest-preset',
  fakeTimers: { enableGlobally: true },
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation)/)',
  ],
};