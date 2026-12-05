// ============================================================
// native-review.js — Play Store "තරු දීම" (Android ඇප් එකේ පමණක්)
//   • ඇප් එක භාවිත කරන අතරතුර කිසිදු තරු ඉල්ලීමක් ස්වයංක්‍රීයව නොපෙන්වයි.
//     තරු යෙදීම සැකසුම් මෙනුවේ "මෙම යෙදුමට තරු යොදන්න" (assets/js/rate-card.js)
//     සහ About පිටුවේ "ඇප් එක ඇගයීමට" හරහා පමණි.
//   • window.MX_REVIEW.ask() — අවශ්‍ය නම් කෙලින්ම In-App Review කවුළුව ඉල්ලීමට
//     (Play විසින් පෙන්වනවාද නැද්ද යන්න තීරණය කරයි).
//   • prepare-assets.mjs මගින් සෑම HTML පිටුවකටම එක් කරයි.
// ============================================================
(function () {
  'use strict';
  var N = window.MatikaNative;
  if (!N) return;
  window.MX_REVIEW = {
    ask: function () {
      try {
        if (typeof N.requestReview === 'function') N.requestReview();
        else if (typeof N.openPlayStore === 'function') N.openPlayStore();
      } catch (e) {}
    }
  };
})();
