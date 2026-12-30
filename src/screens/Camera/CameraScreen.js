import { useState } from 'react';
import { Linking } from 'react-native';
import { useCameraPermission } from 'react-native-vision-camera';
import { StatusMessage } from '../../components/StatusMessage';
import { useIsScreenActive } from '../../hooks/useIsScreenActive';
import { CameraView } from './CameraView';

export function CameraScreen() {
  const isActive = useIsScreenActive();
  const { hasPermission, canRequestPermission, requestPermission } =
    useCameraPermission();
  const [error, setError] = useState(null);

  if (!hasPermission && canRequestPermission) {
    return (
      <StatusMessage
        title="Camera access needed"
        message="JoVision needs the camera to take photos."
        buttonTitle="Allow camera"
        onPress={requestPermission}
      />
    );
  }

  if (!hasPermission) {
    return (
      <StatusMessage
        title="Camera access is blocked"
        message="Turn on the camera permission for JoVision in Settings."
        buttonTitle="Open Settings"
        onPress={() => Linking.openSettings()}
      />
    );
  }

  if (error) {
    return (
      <StatusMessage
        title="The camera could not start"
        message={error.message}
        buttonTitle="Try again"
        onPress={() => setError(null)}
      />
    );
  }

  return <CameraView isActive={isActive} onError={setError} />;
}
