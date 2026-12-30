import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { Camera, usePhotoOutput } from 'react-native-vision-camera';
import {
  deleteLeftoverPhotos,
  discardPhoto,
  savePhoto,
} from '../../services/mediaStorage';
import { PhotoReview } from './PhotoReview';

export function CameraView({ isActive, onError }) {
  const photoOutput = usePhotoOutput({ containerFormat: 'jpeg' });
  const [isBusy, setIsBusy] = useState(false);
  const [photoPath, setPhotoPath] = useState(null);

  useEffect(() => {
    deleteLeftoverPhotos().catch(error => {
      console.warn('Could not delete leftover photos', error);
    });
  }, []);

  async function run(action, errorTitle) {
    setIsBusy(true);
    try {
      await action();
    } catch (error) {
      Alert.alert(errorTitle, error.message);
    } finally {
      setIsBusy(false);
    }
  }

  async function takePhoto() {
    const photo = await photoOutput.capturePhotoToFile({}, {});
    setPhotoPath(photo.filePath);
  }

  async function save() {
    await savePhoto(photoPath);
    setPhotoPath(null);
  }

  async function discard() {
    await discardPhoto(photoPath);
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
        style={[styles.captureButton, isBusy && styles.disabled]}
        disabled={isBusy}
        onPress={() => run(takePhoto, 'Could not take the photo')}
        accessibilityRole="button"
        accessibilityLabel="Take photo"
      />
      {photoPath && (
        <PhotoReview
          path={photoPath}
          disabled={isBusy}
          onSave={() => run(save, 'Could not save the photo')}
          onDiscard={() => run(discard, 'Could not delete the photo')}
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