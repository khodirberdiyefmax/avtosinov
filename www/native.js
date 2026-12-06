// Native bridge for the Android build (Capacitor). In a normal browser this file does nothing.
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var AdMob = C.Plugins && C.Plugins.AdMob;
  if (!AdMob) return;

  // !!! These are Google's official TEST ids. Replace REWARDED_ID with your own
  // rewarded ad unit id from AdMob before publishing (and the APP id in AndroidManifest.xml).
  var REWARDED_ID = 'ca-app-pub-3940256099942544/5224354917';
  var IS_TESTING = true;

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
