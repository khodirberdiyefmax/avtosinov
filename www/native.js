// Native bridge for the Android build (Capacitor). In a normal browser this file does nothing.
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var AdMob = C.Plugins && C.Plugins.AdMob;
  if (!AdMob) return;

  // Real AdMob rewarded ad unit (Avtosinov Games). App id is in AndroidManifest.xml.
  // Set IS_TESTING = true while developing to get Google test ads instead.
  var REWARDED_ID = 'ca-app-pub-6343555570079897/3758170071';
  var IS_TESTING = false;

  var ready = AdMob.initialize({ initializeForTesting: IS_TESTING }).catch(function () {});
  var busy = false;

  function note(text) {
    var m = document.getElementById('msg');
    if (!m) return;
    m.textContent = text;
    m.classList.add('on');
    setTimeout(function () { m.classList.remove('on'); }, 1800);
  }

  window.AndroidAds = {
    showRewarded: function () {
      if (busy) return;
      busy = true;
      ready
        .then(function () { return AdMob.prepareRewardVideoAd({ adId: REWARDED_ID, isTesting: IS_TESTING }); })
        .then(function () { return AdMob.showRewardVideoAd(); })
        .then(function (reward) {
          busy = false;
          if (reward && window.__adReward) window.__adReward();
        })
        .catch(function () {
          busy = false;
          note('Reklama hozircha yo‘q / No ad available');
        });
    }
  };
})();
