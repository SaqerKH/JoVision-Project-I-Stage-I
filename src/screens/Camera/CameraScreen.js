import { StyleSheet, Text, View } from 'react-native';
import { useEffect } from 'react';
import { useIsScreenActive } from '../../hooks/useIsScreenActive';

export function CameraScreen() {

  const isActive = useIsScreenActive();

  useEffect(() => {
    if (!isActive) {
      return;
    }

    console.log('[Camera] start');
    return () => console.log('[Camera] stop');
  }, [isActive]);

  return (
    <View style={styles.container}>
      <Text>Camera screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});