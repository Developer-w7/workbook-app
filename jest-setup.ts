const { Request: CrossRequest, fetch: crossFetch } = require("cross-fetch");
global.fetch = crossFetch;
global.Request = CrossRequest;
global.fetch = fetch;

const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
  key: jest.fn(),
  length: 0,
};
global.localStorage = localStorageMock;
