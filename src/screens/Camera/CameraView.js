import { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { Camera, usePhotoOutput } from 'react-native-vision-camera';
import { PhotoReview } from './PhotoReview';

export function CameraView({ isActive, onError }) {
  const photoOutput = usePhotoOutput({ containerFormat: 'jpeg' });
  const [isCapturing, setIsCapturing] = useState(false);
  const [photoPath, setPhotoPath] = useState(null);

  async function takePhoto() {
    setIsCapturing(true);
    try {
      const photo = await photoOutput.capturePhotoToFile({}, {});
      setPhotoPath(photo.filePath);
    } catch (error) {
      Alert.alert('Could not take the photo', error.message);
    } finally {
      setIsCapturing(false);
    }
  }

  function closeReview() {
    setPhotoPath(null);
  }

  return (
    <View style={styles.container}>
      <Camera
        style={styles.camera}
        device="back"
        outputs={[photoOutput]}
        isActive={isActive}
        onError={onError}
      />
      <Pressable
        style={[styles.captureButton, isCapturing && styles.disabled]}
        disabled={isCapturing}
        onPress={takePhoto}
        accessibilityRole="button"
        accessibilityLabel="Take photo"
      />
      {photoPath && (
        <PhotoReview
          path={photoPath}
          onSave={closeReview}
          onDiscard={closeReview}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  captureButton: {
    position: 'absolute',
    bottom: 32,
    alignSelf: 'center',
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: 'lightgray',
    backgroundColor: 'white',
  },
  disabled: {
    opacity: 0.4,
  },
});