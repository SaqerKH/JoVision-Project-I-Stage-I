import { useEffect, useState } from 'react';
import { SensorType, useAnimatedSensor } from 'react-native-reanimated';
import {
  MOTION_SAMPLING_MS,
  ORIENTATION_INTERVAL_MS,
} from '../constants/config';

export function useGravity() {
  const { sensor, isAvailable } = useAnimatedSensor(SensorType.GRAVITY, {
    interval: MOTION_SAMPLING_MS,
    adjustToInterfaceOrientation: false,
  });
  const [gravity, setGravity] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const { x, y, z } = sensor.get();
      setGravity({ x, y, z });
    }, ORIENTATION_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [sensor]);

  return { gravity, isAvailable };
}