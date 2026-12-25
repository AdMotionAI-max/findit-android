# Android AdMob configuration

After `npx cap add android`, edit the generated native project.

## 1. App ID in AndroidManifest.xml

Inside the `<application>` element in `android/app/src/main/AndroidManifest.xml`, add:

```xml
<meta-data
    android:name="com.google.android.gms.ads.APPLICATION_ID"
    android:value="@string/admob_app_id" />
```

## 2. App ID resource

Create or edit `android/app/src/main/res/values/strings.xml`:

```xml
<resources>
    <string name="app_name">Findit</string>
    <string name="admob_app_id">ca-app-pub-3940256099942544~1458002511</string>
</resources>
```

The value above is Google's Android **test app ID**. Replace it with your own AdMob Android App ID before production release. The App ID uses `~`; the banner unit ID uses `/` and belongs in `src/ad-config.js`.

## 3. Test first

Keep these starter values in `src/ad-config.js` while testing:

- App ID: `ca-app-pub-3940256099942544~1458002511`
- Banner unit: `ca-app-pub-3940256099942544/6300978111`
- `USE_TEST_ADS = true`

After configuring your own AdMob app and banner unit, replace both values and set `USE_TEST_ADS = false`. Rebuild and sync:

```bash
npm run android:sync
```

## 4. Consent

The code calls `requestConsentInfo()` on launch, displays a UMP form if required and available, and only initializes/requests ads when `canRequestAds` is true. Publish the correct consent messages in AdMob Privacy & messaging. Test from relevant regions and with test devices before release. The Privacy options button opens the UMP privacy choices form when available.

Official plugin documentation: https://docs.rdlabo.dev/projects/capacitor-admob
