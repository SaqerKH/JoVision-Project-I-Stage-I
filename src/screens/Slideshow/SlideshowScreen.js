import { StyleSheet, Text, View } from 'react-native';

export function SlideshowScreen() {
  return (
    <View style={styles.container}>
      <Text>Slideshow screen</Text>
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