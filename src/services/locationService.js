import Geolocation from '@react-native-community/geolocation';
import { PermissionsAndroid, Platform } from 'react-native';

const { ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION } =
  PermissionsAndroid.PERMISSIONS;

Geolocation.setRNConfiguration({
  skipPermissionRequests: true,
  authorizationLevel: 'whenInUse',
  enableBackgroundLocationUpdates: false,
});

export async function getLocationPermission() {
  if (Platform.OS !== 'android') {
    return 'denied';
  }
  if (await PermissionsAndroid.check(ACCESS_FINE_LOCATION)) {
    return 'precise';
  }
  if (await PermissionsAndroid.check(ACCESS_COARSE_LOCATION)) {
    return 'approximate';
  }
  return 'denied';
}

export async function requestLocationPermission() {
  if (Platform.OS !== 'android') {
    return new Promise(resolve => {
      Geolocation.requestAuthorization(
        () => resolve('precise'),
        () => resolve('blocked'),
      );
    });
  }

  const results = await PermissionsAndroid.requestMultiple([
    ACCESS_FINE_LOCATION,
    ACCESS_COARSE_LOCATION,
  ]);

  if (results[ACCESS_FINE_LOCATION] === 'granted') {
    return 'precise';
  }
  if (results[ACCESS_COARSE_LOCATION] === 'granted') {
    return 'approximate';
  }
  return results[ACCESS_COARSE_LOCATION] === 'never_ask_again'
    ? 'blocked'
    : 'denied';
}

export function watchLocation({ isPrecise, onLocation, onError }) {
  const watchId = Geolocation.watchPosition(
    ({ coords, timestamp }) => {
      onLocation({
        latitude: coords.latitude,
        longitude: coords.longitude,
        altitude: coords.altitude,
        speed: coords.speed >= 0 ? coords.speed : null,
        timestamp,
      });
    },
    onError,
    { enableHighAccuracy: isPrecise, distanceFilter: 0 },
  );

  return () => Geolocation.clearWatch(watchId);
}