import {
  ActivityIndicator,
  Linking,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ReadingRow } from '../../components/ReadingRow';
import { StatusMessage } from '../../components/StatusMessage';
import { useLocation } from '../../hooks/useLocation';
import { useLocationPermission } from '../../hooks/useLocationPermission';
import { formatReading } from '../../utils/formatReading';

export function LocationSection({ isActive }) {
  const { permission, requestPermission } = useLocationPermission(isActive);
  const isPrecise = permission === 'precise';
  const isGranted = isPrecise || permission === 'approximate';
  const { location, error, retry } = useLocation({
    isEnabled: isActive && isGranted,
    isPrecise,
  });

  if (permission === 'denied') {
    return (
      <StatusMessage
        title="Location access needed"
        message="JoVision needs your location to show your position and speed."
        buttonTitle="Allow location"
        onPress={requestPermission}
      />
    );
  }

  if (permission === 'blocked') {
    return (
      <StatusMessage
        title="Location access is blocked"
        message="Turn on the location permission for JoVision in Settings."
        buttonTitle="Open Settings"
        onPress={() => Linking.openSettings()}
      />
    );
  }

  if (error) {
    return (
      <StatusMessage
        title="Location is not available"
        message="Check that Location is turned on, then try again."
        buttonTitle="Try again"
        onPress={retry}
      />
    );
  }

  if (!location) {
    return <ActivityIndicator style={styles.section} size="large" />;
  }

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Location</Text>
      <ReadingRow
        label="Latitude"
        value={formatReading(location.latitude, 6, '°')}
      />
      <ReadingRow
        label="Longitude"
        value={formatReading(location.longitude, 6, '°')}
      />
      <ReadingRow
        label="Altitude"
        value={formatReading(location.altitude, 1, ' m')}
      />
      <ReadingRow
        label="Speed"
        value={formatReading(location.speed, 1, ' m/s')}
      />
      <ReadingRow
        label="Updated"
        value={new Date(location.timestamp).toLocaleTimeString()}
      />
      {!isPrecise && (
        <Text>Approximate location: altitude and speed may be wrong.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
});