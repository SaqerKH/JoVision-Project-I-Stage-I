import { Button, Image, StyleSheet, View } from 'react-native';

export function PhotoReview({ path, disabled, onSave, onDiscard }) {
  return (
    <View style={styles.container}>
      <Image
        style={styles.photo}
        source={{ uri: `file://${path}` }}
        resizeMode="cover"
      />
      <View style={styles.actions}>
        <Button
          title="Discard"
          color="#c62828"
          disabled={disabled}
          onPress={onDiscard}
        />
        <Button title="Save" disabled={disabled} onPress={onSave} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'black',
  },
  photo: {
    flex: 1,
  },
  actions: {
    position: 'absolute',
    bottom: 32,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});