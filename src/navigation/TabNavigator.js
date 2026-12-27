import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CameraScreen } from '../screens/Camera/CameraScreen';
import { GalleryScreen } from '../screens/Gallery/GalleryScreen';
import { SensorsScreen } from '../screens/Sensors/SensorsScreen';
import { SlideshowScreen } from '../screens/Slideshow/SlideshowScreen';
import { ROUTES } from './routes';

const Tab = createBottomTabNavigator();

const screenOptions = {
  tabBarIconStyle: { display: 'none' },
  tabBarLabelStyle: { fontSize: 14, marginStart: 0, marginEnd: 0 },
  tabBarLabelPosition: 'beside-icon',
};

export function TabNavigator() {
  return (
    <Tab.Navigator screenOptions={screenOptions}>
      <Tab.Screen name={ROUTES.CAMERA} component={CameraScreen} />
      <Tab.Screen name={ROUTES.SENSORS} component={SensorsScreen} />
      <Tab.Screen name={ROUTES.GALLERY} component={GalleryScreen} />
      <Tab.Screen name={ROUTES.SLIDESHOW} component={SlideshowScreen} />
    </Tab.Navigator>
  );
}