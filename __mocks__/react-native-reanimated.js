export const SensorType = { GRAVITY: 3 };

export const useAnimatedSensor = () => ({
  sensor: { get: () => ({ x: 0, y: -9.81, z: 0 }) },
  isAvailable: true,
});