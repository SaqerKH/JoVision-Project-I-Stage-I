export default {
  setRNConfiguration: jest.fn(),
  requestAuthorization: jest.fn(),
  watchPosition: jest.fn(() => 1),
  clearWatch: jest.fn(),
};