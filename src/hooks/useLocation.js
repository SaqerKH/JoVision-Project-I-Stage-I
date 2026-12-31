import { useEffect, useState } from 'react';
import { LOCATION_INTERVAL_MS } from '../constants/config';
import { watchLocation } from '../services/locationService';

export function useLocation({ isEnabled, isPrecise }) {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!isEnabled) {
      return;
    }

    let latest = null;

    const stopWatching = watchLocation({
      isPrecise,
      onLocation: newLocation => {
        const isFirst = latest === null;
        latest = newLocation;
        setError(null);
        if (isFirst) {
          setLocation(latest);
        }
      },
      onError: setError,
    });

    const timer = setInterval(() => {
      if (latest) {
        setLocation(latest);
      }
    }, LOCATION_INTERVAL_MS);

    return () => {
      stopWatching();
      clearInterval(timer);
    };
  }, [isEnabled, isPrecise, attempt]);

  function retry() {
    setError(null);
    setAttempt(current => current + 1);
  }

  return { location, error, retry };
}