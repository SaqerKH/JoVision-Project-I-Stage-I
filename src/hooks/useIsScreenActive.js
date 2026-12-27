import { useIsFocused } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

export function useIsScreenActive() {
  const isFocused = useIsFocused();
  const [isInForeground, setIsInForeground] = useState(
    AppState.currentState !== 'background',
  );

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextState => {
      setIsInForeground(nextState === 'active');
    });

    return () => subscription.remove();
  }, []);

  return isFocused && isInForeground;
}