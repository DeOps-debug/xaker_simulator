# XAKER SIMULATOR — Google Play release checklist

This file tracks release readiness. A successful Preview APK build is not a Play Store release.

## Build configuration
- [x] Android wrapper uses Capacitor 7.
- [x] Preview APK is built from `foundation/light-ui` only.
- [x] Preview build targets Android 16 / API 36 (required for new apps and updates submitted from 31 August 2026).
- [ ] Build a signed release Android App Bundle (`.aab`).
- [ ] Configure a protected upload keystore and signing credentials.
- [ ] Set a stable application versionCode/versionName and verify package ID `ru.gdevloment.xakersimulator`.
- [ ] Verify the final AAB with bundletool / Play Console pre-launch checks.

## Game quality
- [ ] Install the latest Preview APK on a physical Android phone.
- [ ] Complete a fresh new-game playthrough and a separate continue-save playthrough.
- [ ] Verify food/water purchases, inventory, manual use, and automatic consumption during work.
- [ ] Verify jobs, career promotions, housing/vehicle requirements, bot PC-power gate, program creation/testing/sales.
- [ ] Verify PC component compatibility, shopping, city travel, bank, stock exchange, company, missions, and achievements.
- [ ] Verify save export/import and upgrade from an older save.
- [ ] Check small and large phone screens, app pause/resume, offline launch, and Android back navigation.
- [ ] Fix all crashes, broken buttons, dead ends, and progression blockers.

## Google Play Console
- [ ] Create the app entry and confirm developer account requirements.
- [ ] Upload the signed AAB to internal testing first.
- [ ] Complete app access, ads, content rating, target audience, and Data safety declarations truthfully.
- [ ] Publish a public privacy policy URL and add it in Play Console.
- [ ] Prepare app icon, feature graphic, phone screenshots, short and full descriptions.
- [ ] Complete Play Console pre-launch report and resolve policy/device issues.
- [ ] Submit for review only after real-device testing.

## Signing secrets needed for automated release builds
The release pipeline must use a private upload keystore. Never commit the keystore or passwords to this repository. Store them as protected GitHub Actions secrets:
- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

The keystore is controlled by the app owner. If it is lost, future updates may become difficult or impossible without Play App Signing recovery procedures. Keep an encrypted offline backup.

## Current status
The latest known Preview APK and smoke tests succeeded on commit `17a44daae066968330aa921f83ecd9b627f3dfc9`. Subsequent commits update the preview Android target to API 36; wait for the newest CI run before treating that newer build as verified.

The Preview APK is debug-signed and is for device testing only. It is not the signed Play Store AAB.
