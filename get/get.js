(function () {
  var ua = navigator.userAgent, pad = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  if (/Android/i.test(ua)) location.replace('https://play.google.com/store/apps/details?id=bg.glasnik');
  else if (/iPhone|iPad|iPod/.test(ua) || pad) location.replace('https://apps.apple.com/bg/app/glasnik/id6819084732');
})();
