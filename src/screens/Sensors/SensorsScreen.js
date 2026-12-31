import { StyleSheet, View } from 'react-native';
import { useIsScreenActive } from '../../hooks/useIsScreenActive';
import { LocationSection } from './LocationSection';

export function SensorsScreen() {
  const isActive = useIsScreenActive();

  return (
    <View style={styles.container}>
      <LocationSection isActive={isActive} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});