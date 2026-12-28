export const Camera = () => null;

export const useCameraPermission = () => ({
  hasPermission: false,
  canRequestPermission: true,
  requestPermission: jest.fn(),
});