module.exports = {
  moduleDirectories: ["./node_modules", "src"],
  moduleNameMapper: {
    "\\.(jpg|jpeg|png|gif|eot|otf|webp|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$":
      "./__mocks__/fileMock.js",
    "\\.(css|less|sass|scss)$": "identity-obj-proxy",
  },
  transform: {
    "^.+\\.(js|jsx|ts|tsx)$": "babel-jest",
    // "^.+\\.svg$": "jest-svg-transformer",
    "^.+\\.svg$": "jest-transform-stub",
  },
  transformIgnorePatterns: ["node_modules/(?!axios)"],
  setupFilesAfterEnv: ["./jest-setup.ts"],
  testEnvironment: "jsdom",
  // resolver: { nullResolver: null },
  // testPathIgnorePatterns: ["/node_modules/", "/dist/"],
  // collectCoverage: true,
  // coverageDirectory: "coverage",
  // coverageReporters: ["text", "lcov"],
  // coveragePathIgnorePatterns: [
  //   "/node_modules/",
  //   "/dist/",
  //   "jest-setup.ts",
  //   ".d.ts",
  // ],
  // snapshotSerializers: ["jest-serializer-path"],
};
