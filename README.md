# Avtosinov — Android

Real physics car-testing game (three.js) packaged for Android with Capacitor.

- `www/` — the game (index.html, models, sounds, fonts, three.js). Works offline.
- `www/native.js` — AdMob rewarded-ad bridge (`window.AndroidAds`).
- `android/` — Capacitor Android project.
- `.github/workflows/build-apk.yml` — every push to `main` builds `Avtosinov.apk` and publishes it under **Releases**.

## Before publishing to Google Play
1. Create an AdMob app + rewarded ad unit and replace the TEST ids in
   `android/app/src/main/AndroidManifest.xml` (APPLICATION_ID) and `www/native.js` (REWARDED_ID, IS_TESTING=false).
2. Build a signed release AAB (release keystore) instead of the debug APK.

## Credits
See the in-game "More → Credits" screen. 3D models CC BY 4.0 (Comrade1280; Eric Chadwick / Darmstadt Graphics Group),
engine sound CC BY 3.0 (qubodup), engine loops CC0 (domasx2), engine start sounds by Yahyo, three.js MIT.
