// 썸네일을 누르면 그 자리에서 영상 재생
document.querySelectorAll('.thumb').forEach(function (b) {
  b.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube.com/embed/' + b.dataset.id + '?autoplay=1&rel=0';
    f.title = b.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.allowFullscreen = true;
    b.replaceWith(f);
  });
});
// 채널별 탭 (좌우 방향키로도 이동)
var tabs = Array.from(document.querySelectorAll('.tab'));
function pick(t) {
  tabs.forEach(function (x) {
    var on = x === t;
    x.setAttribute('aria-selected', on);
    x.tabIndex = on ? 0 : -1;
    document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
  });
}
tabs.forEach(function (t, i) {
  t.addEventListener('click', function () { pick(t); });
  t.addEventListener('keydown', function (e) {
    var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d) { var n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus(); }
  });
});
pick(tabs[0]);
