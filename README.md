# Findit — Android / Google Play starter

This project packages the supplied `Findit.html` game as an Android app using Capacitor 9 and adds a native Google AdMob adaptive banner with Google's test ad IDs and the Google UMP consent flow.

## Current state

- Your supplied game code is included as `index.html`.
- The Android wrapper and AdMob integration source are prepared.
- AdMob is deliberately configured in **TEST MODE**. No live ad revenue will be generated until your own AdMob IDs are entered and the app is reviewed/tested.
- The native `android/` folder and signed `.aab` are generated on your computer by the steps below. This archive is a source project, not a ready-to-upload Play Store bundle.

## Before first release — required account values

1. Choose and confirm a unique permanent Android application ID (currently `com.findit.wordgame`). Do not change it after publishing.
2. In AdMob, create an Android app named Findit and a banner ad unit. Copy both the **App ID** (`ca-app-pub-...~...`) and **Banner ad unit ID** (`ca-app-pub-.../...`). Never confuse these two IDs.
3. Replace the two IDs in `src/ad-config.js` and set `USE_TEST_ADS = false` only after testing with Google's test IDs. Also replace the Android manifest string as described in `docs/ANDROID_ADMOB_SETUP.md`.
4. Create and publish the privacy policy page at a public HTTPS URL. The template in `docs/PRIVACY_POLICY_TEMPLATE.md` is a starting point only; complete it to match your actual AdMob account settings and data practices.
5. Configure and publish the applicable GDPR/EEA, UK, and other consent messages in AdMob Privacy & messaging. The app asks UMP for consent on launch and provides a Privacy options control.

## Build on Windows

Install Node.js LTS and Android Studio, then open PowerShell in this folder:

```powershell
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

If the `android` directory already exists, skip `npx cap add android` and run `npx cap sync android` after each web or plugin change.

In Android Studio:

1. Allow Gradle sync and install the Android SDK requested by the project.
2. Apply the AdMob manifest and string configuration from `docs/ANDROID_ADMOB_SETUP.md`.
3. Run the app on a real Android phone. Check the game, local saved progress, keyboard/touch input, pause/resume, consent and test banner.
4. Select **Build > Generate Signed Bundle / APK > Android App Bundle**. Create and securely back up your upload key. Do not share it.
5. Upload the signed `.aab` to a Play Console internal testing track first.

## Ad format

The starter uses a bottom adaptive banner. It does not insert full-screen ads during active word play. This is a less disruptive first release. Test ads only until your own AdMob IDs are configured. Never click your own live ads.

## Important publishing checks

- The Play Store listing must declare **Contains ads**.
- Complete the Data safety form based on the final AdMob SDK behaviour and your app configuration; do not guess answers.
- Add the same public privacy-policy URL to the app and Play Console.
- Complete target audience, content rating, app access, and other Play Console declarations truthfully.
- As of 25 Dec 2026, Google's published policy says new apps and updates submitted from 31 Aug 2026 must target Android 16 / API 36 or higher. Check Play Console for the current requirement at submission time.
- A new personal developer account may have additional closed-testing requirements. Your account type and Play Console dashboard determine the exact steps.

## Known limitations to resolve before release

- The game currently loads Fraunces and Outfit fonts from Google Fonts. It falls back to system fonts if unavailable; the game itself is local.
- The existing duel feature is a local code-based challenge, not online multiplayer or server-backed matchmaking.
- The app package ID is a placeholder until you confirm it is unique and permanent.
- The privacy policy template must be completed and hosted before release.
- The generated Android project, signed bundle, real-device testing, Play listing assets and policy declarations are not included as completed/published items in this source archive.
