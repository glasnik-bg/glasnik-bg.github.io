(function () {
  if (/^bg\b/i.test(navigator.language || '') && !/[?&]lang=en\b/.test(location.search)) location.replace('bg/' + location.hash);
})();
