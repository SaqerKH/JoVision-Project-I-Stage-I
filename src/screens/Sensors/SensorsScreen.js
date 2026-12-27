import { StyleSheet, Text, View } from 'react-native';

export function SensorsScreen() {
  return (
    <View style={styles.container}>
      <Text>Sensors screen</Text>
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