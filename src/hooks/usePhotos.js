import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { listPhotos } from '../services/mediaStorage';

export function usePhotos() {
  const [photos, setPhotos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    try {
      setPhotos(await listPhotos());
      setError(null);
    } catch (caughtError) {
      setError(caughtError);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  return { photos, isLoading, error, refresh };
}