// 전역 카운트다운 계산 (브라우저와 Node에서 같이 써요)
// 목표 시각: KST 2026-12-16 00:00. 실제 전역 시각이 확인되면 TARGET_KST만 바꾸면 돼요.
(function (root) {
  'use strict';

  var TARGET_KST = '2026-12-16T00:00:00+09:00';
  var KST_OFFSET_MS = 9 * 60 * 60 * 1000;
  var DAY_MS = 24 * 60 * 60 * 1000;

  // 남은 시간을 일·시·분·초로 나눠요. 목표가 지나면 모두 0이고 done이 true예요.
  function remaining(nowMs, targetMs) {
    var diff = Math.max(0, targetMs - nowMs);
    var totalSeconds = Math.floor(diff / 1000);
    return {
      done: targetMs - nowMs <= 0,
      totalSeconds: totalSeconds,
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60
    };
  }

  // KST 달력 날짜 기준 D-day 글자: 'D-5', 'D-DAY', 'D+1'
  function dDayLabel(nowMs, targetMs) {
    var today = Math.floor((nowMs + KST_OFFSET_MS) / DAY_MS);
    var target = Math.floor((targetMs + KST_OFFSET_MS) / DAY_MS);
    var n = target - today;
    if (n > 0) return 'D-' + n;
    if (n === 0) return 'D-DAY';
    return 'D+' + (-n);
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  var api = {
    TARGET_KST: TARGET_KST,
    targetMs: Date.parse(TARGET_KST),
    remaining: remaining,
    dDayLabel: dDayLabel,
    pad2: pad2
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.Countdown = api;
  }
})(this);
