# JoVision

A React Native CLI app that uses the phone's camera, location, motion sensor and file system.

## Features (Stage I)

- **Camera:** live preview, take a photo, then save or discard it.
- **Sensors:** latitude, longitude, altitude and speed every 10 seconds; X, Y and Z orientation every 500 ms.
- **Gallery:** all saved photos, with pull-to-refresh.
- **Slideshow:** changes photo every second, with pause and resume.

The camera, location, motion sensor and slideshow timer stop when you leave their screen or the app.

## Requirements

- Node.js 22.13+ (22.x), 24.3+ (24.x), or 26+
- JDK 17
- Android SDK Platform 37, Build-Tools 37.0.0, NDK 27.1.12297006
- An Android device or emulator with Android 7.0 or later

## Run the app

```sh
npm install
npm start
```

In a second terminal:

```sh
npm run android
```

## Run the checks

```sh
npm run lint
npm test
```

## Project structure

| Folder | Purpose |
| --- | --- |
| `src/screens` | One folder per screen |
| `src/components` | Shared UI |
| `src/hooks` | State, timers and lifecycle |
| `src/services` | The only code that talks to files and location |
| `src/utils` | Small functions without React |
| `src/navigation` | Tabs and stack |
| `src/constants` | Intervals and names |

## Main libraries

- React Navigation
- VisionCamera 5
- `@dr.pogodin/react-native-fs`
- `@react-native-community/geolocation`
- Reanimated (gravity sensor)

## Platform status

Tested on an Android emulator. The iOS project is configured but has not been built or tested.