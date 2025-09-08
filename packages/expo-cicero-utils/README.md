# @cicero/expo-cicero-utils

Small JS-only helpers and UI components designed for Expo and React Native. Works in Expo Go and on Android.

## Install (local workspace)

This repo is set up as a workspace, so from the root:

```powershell
npm install
npm --workspace @cicero/expo-cicero-utils run build
```

Then import in the app:

```ts
import { BrandButton, useAndroidBackHandler } from '@cicero/expo-cicero-utils';
```

## API
- BrandButton: branded button component
- useAndroidBackHandler(cb): listen to Android back press; return true in cb to consume event

## Publish

```powershell
cd packages/expo-cicero-utils
npm publish --access public
```
