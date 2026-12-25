import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  AdmobConsentStatus,
  BannerAdPosition,
  BannerAdSize
} from '@capacitor-community/admob';
import { BANNER_AD_UNIT_ID, USE_TEST_ADS } from './ad-config.js';

let started = false;

async function startAds() {
  if (!Capacitor.isNativePlatform() || started) return;
  try {
    let consent = await AdMob.requestConsentInfo();
    if (
      consent.isConsentFormAvailable &&
      consent.status === AdmobConsentStatus.REQUIRED
    ) {
      consent = await AdMob.showConsentForm();
    }
    if (!consent.canRequestAds) return;

    await AdMob.initialize();
    await AdMob.showBanner({
      adId: BANNER_AD_UNIT_ID,
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: USE_TEST_ADS
    });
    started = true;
    document.body.classList.add('ads-enabled');
  } catch (error) {
    // The game remains playable if consent or ad loading is unavailable.
    console.warn('Findit ads were not started:', error);
  }
}

// Wait until the game UI has loaded before presenting the native banner.
window.addEventListener('load', () => {
  setTimeout(startAds, 700);
}, { once: true });

const privacyButton = document.getElementById('privacy-options');
privacyButton?.addEventListener('click', async () => {
  if (!Capacitor.isNativePlatform()) {
    alert('Privacy options are available in the Android app.');
    return;
  }
  try {
    await AdMob.showPrivacyOptionsForm();
  } catch (error) {
    console.warn('Privacy options form is not available:', error);
  }
});
