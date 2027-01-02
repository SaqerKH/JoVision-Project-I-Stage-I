import { StyleSheet, Text, View } from 'react-native';
import { ReadingRow } from '../../components/ReadingRow';
import { useGravity } from '../../hooks/useGravity';
import { formatReading } from '../../utils/formatReading';

export function OrientationSection() {
  const { gravity, isAvailable } = useGravity();

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Orientation</Text>
      {isAvailable ? (
        <>
          <ReadingRow label="X" value={formatReading(gravity?.x, 2, ' m/s²')} />
          <ReadingRow label="Y" value={formatReading(gravity?.y, 2, ' m/s²')} />
          <ReadingRow label="Z" value={formatReading(gravity?.z, 2, ' m/s²')} />
        </>
      ) : (
        <Text>This device has no gravity sensor.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
});