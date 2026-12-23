// The question to try, and the film. Nothing is saved, nothing is sent.
(function () {
  var box = document.querySelector('.letter'), counts = [18, 38, 53, 16];
  if (box) {
    var rows = Array.prototype.slice.call(box.querySelectorAll('button'));
    rows.forEach(function (row, i) {
      row.addEventListener('click', function () {
        var with_ = counts.map(function (n, k) { return n + (k === i ? 1 : 0); }), all = with_.reduce(function (a, b) { return a + b; }, 0);
        box.classList.add('done');
        rows.forEach(function (r, k) {
          var share = Math.round((with_[k] / all) * 100) + '%';
          r.setAttribute('aria-pressed', String(k === i));
          r.querySelector('.fill').style.width = share;
          r.querySelector('.p').textContent = share;
        });
      });
    });
  }
  var film = document.querySelector('.film video'), play = document.querySelector('.play');
  if (film && play) play.addEventListener('click', function () {
    film.controls = true;
    film.scrollIntoView({ block: 'center' });
    var p = film.play();
    if (p && p.catch) p.catch(function () {});
  });
})();
