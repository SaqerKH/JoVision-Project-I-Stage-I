import { Linking, StyleSheet, Text, View } from 'react-native';
import { StatusMessage } from '../../components/StatusMessage';
import { useLocationPermission } from '../../hooks/useLocationPermission';

export function LocationSection({ isActive }) {
  const { permission, requestPermission } = useLocationPermission(isActive);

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

  return (
    <View style={styles.section}>
      <Text>Location permission: {permission}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    flex: 1,
    padding: 24,
  },
});