# Earthquakes Explorer (React Native)

An Android app for browsing recent earthquakes around the world, using live data from the US Geological Survey. Built in 2024 with Expo and TypeScript.

I also built a [native version in Kotlin](https://github.com/Erik2121/earthquakes-explorer-android) with the same main features.

**Built with:** React Native 0.74, Expo 51, TypeScript, Firebase Authentication, React Navigation, Axios

## Features

- **Browse earthquakes** from the past hour, day, week or month, filtered by minimum magnitude.
- **Color-coded severity:** green below magnitude 2, orange below 4, red from 4 up.
- **Details** for each earthquake: place, time, review status and tsunami flag.
- **Report an earthquake** you felt, and search reports by place.
- **Accounts** with email and password. Changing the password asks for the current one first.

## How it works

- **Login decides the navigation.** `App.tsx` listens to the Firebase auth state and shows either the login screens or the app. The session is saved on the device, so users stay signed in.
- **Reports are a mock.** There is no server for them: they are saved on the device with AsyncStorage, starting from three sample entries.
- **Long lists stay responsive.** A month of data has over 10,000 earthquakes, so the list only renders what is on screen.
- **Live data** comes from the public [USGS GeoJSON feeds](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php).

```
App.tsx                  navigation and auth state
src/Firebase.ts          Firebase setup
src/app/screens/         one folder per screen
src/app/common/          shared components, styles and helpers
```

## Run it

You need Node.js, an Android device or emulator with [Expo Go for SDK 51](https://expo.dev/go), and a Firebase project with **Email/Password** sign-in enabled.

```
npm install
cp .env.example .env.local
npm run android
```

Before the last step, fill in `.env.local` with the values of a web app from your Firebase project.

The app targets Android: messages use Android toasts, which iOS does not have.
