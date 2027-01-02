import { StyleSheet, View } from 'react-native';
import { useIsScreenActive } from '../../hooks/useIsScreenActive';
import { LocationSection } from './LocationSection';
import { OrientationSection } from './OrientationSection';

export function SensorsScreen() {
  const isActive = useIsScreenActive();

  return (
    <View style={styles.container}>
      <View style={styles.half}>
        <LocationSection isActive={isActive} />
      </View>
      <View style={styles.half}>{isActive && <OrientationSection />}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  half: {
    flex: 1,
  },
});