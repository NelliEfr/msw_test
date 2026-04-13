// jest.config.js
export default {
  testEnvironment: "jest-environment-jsdom",
  testEnvironmentOptions: {
    customExportConditions: ['']
  },
  setupFiles: ["<rootDir>/src/testPolyfills.js"],
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],

  transform: {
    "^.+\\.(js|jsx|mjs)$": "babel-jest"
  },

  transformIgnorePatterns: [
    "node_modules/(?!(msw|@mswjs|rettime|until-async|@bundled-es-modules)/)"
  ],
};