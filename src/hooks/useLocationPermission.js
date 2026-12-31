import { useEffect, useState } from 'react';
import {
  getLocationPermission,
  requestLocationPermission,
} from '../services/locationService';

export function useLocationPermission(isActive) {
  const [permission, setPermission] = useState('checking');

  useEffect(() => {
    if (!isActive) {
      return;
    }

    getLocationPermission().then(current => {
      setPermission(previous =>
        current === 'denied' && previous === 'blocked' ? 'blocked' : current,
      );
    });
  }, [isActive]);

  async function requestPermission() {
    setPermission(await requestLocationPermission());
  }

  return { permission, requestPermission };
}